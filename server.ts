import express from 'express';
import crypto from 'crypto';
import fs from 'fs';
import http from 'http';
import path from 'path';
import multer from 'multer';
import {
  MAX_PRESCRIPTION_BYTES,
  checkFileSignature,
  sanitizeText,
  validatePrescriptionFile,
  validateRequestInput,
} from './src/lib/validation.ts';
import { checkServiceAreaCoverage } from './src/lib/coverage.ts';

interface StoredOrderRequest {
  referenceId: string;
  submittedAt: string;
  fullName: string;
  phone: string;
  email: string;
  serviceType: string;
  deliveryArea: string;
  message: string;
  attachmentMeta: {
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    sha256: string;
  } | null;
}

const MAX_RECORDS = 250;
const submittedRequests: StoredOrderRequest[] = [];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_PRESCRIPTION_BYTES,
    files: 1,
    fields: 10,
  },
});

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  const PORT = Number(process.env.PORT) || 3000;

  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/coverage', (req, res) => {
    const area = typeof req.query.area === 'string' ? req.query.area : '';
    const result = checkServiceAreaCoverage(area);
    res.json(result);
  });

  app.post(
    '/api/requests',
    (req, res, next) => {
      upload.single('prescription')(req, res, (err: unknown) => {
        if (err instanceof multer.MulterError) {
          if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
              ok: false,
              error: 'Prescription attachment must be 5 MB or smaller.',
            });
          }
          return res.status(400).json({
            ok: false,
            error: 'Could not process the attached file. Please upload a valid PDF or image.',
          });
        }
        if (err) {
          return res.status(400).json({
            ok: false,
            error: 'File upload failed. Please try again.',
          });
        }
        next();
      });
    },
    (req, res) => {
      const validation = validateRequestInput({
        fullName: req.body?.fullName ?? '',
        phone: req.body?.phone ?? '',
        email: req.body?.email ?? '',
        serviceType: req.body?.serviceType ?? '',
        deliveryArea: req.body?.deliveryArea ?? '',
        message: req.body?.message ?? '',
      });

      if (!validation.valid) {
        return res.status(400).json({
          ok: false,
          error: 'Please review the highlighted fields and try again.',
          fieldErrors: validation.errors,
        });
      }

      let attachmentMeta: StoredOrderRequest['attachmentMeta'] = null;
      if (req.file) {
        const fileCheck = validatePrescriptionFile({
          name: req.file.originalname,
          type: req.file.mimetype,
          size: req.file.size,
        });

        if (!fileCheck.valid) {
          return res.status(400).json({
            ok: false,
            error: fileCheck.error,
            fieldErrors: { prescription: fileCheck.error },
          });
        }

        const signatureOk = checkFileSignature(req.file.buffer, req.file.mimetype);
        if (!signatureOk) {
          return res.status(400).json({
            ok: false,
            error:
              'The uploaded file content does not match its file format. Please attach a genuine PDF, JPG, PNG, or WEBP file.',
            fieldErrors: {
              prescription:
                'Uploaded file content does not match a valid PDF, JPG, PNG, or WEBP.',
            },
          });
        }

        const sha256 = crypto
          .createHash('sha256')
          .update(req.file.buffer)
          .digest('hex');

        attachmentMeta = {
          originalName: sanitizeText(path.basename(req.file.originalname), 120),
          mimeType: req.file.mimetype,
          sizeBytes: req.file.size,
          sha256,
        };
      }

      const referenceId = `AM-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
      const submittedAt = new Date().toISOString();

      const record: StoredOrderRequest = {
        referenceId,
        submittedAt,
        fullName: validation.sanitized.fullName,
        phone: validation.sanitized.phone,
        email: validation.sanitized.email,
        serviceType: validation.sanitized.serviceType,
        deliveryArea: validation.sanitized.deliveryArea,
        message: validation.sanitized.message,
        attachmentMeta,
      };

      submittedRequests.unshift(record);
      if (submittedRequests.length > MAX_RECORDS) {
        submittedRequests.length = MAX_RECORDS;
      }

      return res.status(201).json({
        ok: true,
        referenceId,
        submittedAt,
        serviceType: record.serviceType,
        hasAttachment: Boolean(attachmentMeta),
        attachmentName: attachmentMeta?.originalName ?? null,
      });
    }
  );

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const hmrEnabled = process.env.DISABLE_HMR !== 'true';
    const appUrlHost = (() => {
      try {
        return process.env.APP_URL ? new URL(process.env.APP_URL).hostname : null;
      } catch {
        return null;
      }
    })();

    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: appUrlHost ? [appUrlHost] : undefined,
        hmr: hmrEnabled,
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Application build not found.');
      }
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`AmirMeds server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
