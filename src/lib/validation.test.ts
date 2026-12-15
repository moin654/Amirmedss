import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateRequestInput,
  validatePrescriptionFile,
  checkFileSignature,
  MAX_PRESCRIPTION_BYTES,
} from './validation';
import { checkServiceAreaCoverage } from './coverage';

test('validateRequestInput rejects missing required fields', () => {
  const result = validateRequestInput({
    fullName: '',
    phone: '',
    email: 'not-an-email',
    message: 'hi',
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
});

test('validateRequestInput accepts valid input with optional email omitted and sanitizes angle brackets', () => {
  const result = validateRequestInput({
    fullName: '  Amina Tariq <script>  ',
    phone: '+92 300 1234567',
    email: '',
    serviceType: 'Daily Pill Box Organization',
    deliveryArea: 'F-10, Islamabad',
    message: 'Need weekly pill box organization according to attached prescription.',
  });
  assert.equal(result.valid, true);
  assert.equal(result.sanitized.fullName, 'Amina Tariq script');
  assert.equal(result.sanitized.email, '');
  assert.equal(result.sanitized.serviceType, 'Daily Pill Box Organization');
});

test('validatePrescriptionFile enforces extension, mime type, and 5 MB limit', () => {
  assert.equal(
    validatePrescriptionFile({
      name: 'rx-upload.pdf',
      type: 'application/pdf',
      size: 1024 * 200,
    }).valid,
    true
  );

  assert.equal(
    validatePrescriptionFile({
      name: 'malware.exe',
      type: 'application/octet-stream',
      size: 1024,
    }).valid,
    false
  );

  assert.equal(
    validatePrescriptionFile({
      name: 'huge.jpg',
      type: 'image/jpeg',
      size: MAX_PRESCRIPTION_BYTES + 1,
    }).valid,
    false
  );
});

test('checkFileSignature validates magic bytes for PDF, JPEG, PNG, and WEBP', () => {
  const pdf = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34]);
  const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0]);
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const webp = new Uint8Array([
    0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
  ]);
  const spoofed = new Uint8Array([0x3c, 0x68, 0x74, 0x6d, 0x6c, 0x3e]);

  assert.equal(checkFileSignature(pdf, 'application/pdf'), true);
  assert.equal(checkFileSignature(jpg, 'image/jpeg'), true);
  assert.equal(checkFileSignature(png, 'image/png'), true);
  assert.equal(checkFileSignature(webp, 'image/webp'), true);
  assert.equal(checkFileSignature(spoofed, 'application/pdf'), false);
});

test('checkServiceAreaCoverage identifies Rawalpindi/Islamabad and refuses outside claims', () => {
  const isb = checkServiceAreaCoverage('F-8 Markaz, Islamabad');
  assert.equal(isb.status, 'covered');
  assert.equal(isb.city, 'Islamabad');

  const rwp = checkServiceAreaCoverage('Chaklala Scheme 3');
  assert.equal(rwp.status, 'covered');
  assert.equal(rwp.city, 'Rawalpindi');

  const outside = checkServiceAreaCoverage('Lahore Gulberg');
  assert.equal(outside.status, 'outside');
  assert.equal(outside.city, null);
});
