export const MAX_PRESCRIPTION_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_PRESCRIPTION_MIME_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;

export const ALLOWED_PRESCRIPTION_EXTENSIONS = [
  '.pdf',
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
] as const;

export const SERVICE_TYPES = [
  'Online Pharmacy Order',
  'Prescription Sharing',
  'Daily Pill Box Organization',
  'Medicine Delivery',
  'General Inquiry',
] as const;

export type ServiceType = (typeof SERVICE_TYPES)[number];

export interface RequestFormInput {
  fullName: string;
  phone: string;
  email?: string;
  serviceType?: string;
  deliveryArea?: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof RequestFormInput, string>>;
  sanitized: {
    fullName: string;
    phone: string;
    email: string;
    serviceType: ServiceType;
    deliveryArea: string;
    message: string;
  };
}

export function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function isValidPhone(phone: string): boolean {
  const cleaned = phone.trim();
  if (!/^[+\d\s().-]+$/.test(cleaned)) return false;
  const digits = cleaned.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function isValidEmail(email: string): boolean {
  if (!email) return true; // optional field
  if (email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function validateRequestInput(input: RequestFormInput): ValidationResult {
  const fullName = sanitizeText(input.fullName, 100);
  const phone = sanitizeText(input.phone, 30);
  const email = sanitizeText(input.email ?? '', 254);
  const deliveryArea = sanitizeText(input.deliveryArea ?? '', 120);
  const message = sanitizeText(input.message, 2000);

  const rawService = sanitizeText(input.serviceType ?? '', 80);
  const serviceType: ServiceType = (SERVICE_TYPES as readonly string[]).includes(rawService)
    ? (rawService as ServiceType)
    : 'Online Pharmacy Order';

  const errors: Partial<Record<keyof RequestFormInput, string>> = {};

  if (!fullName || fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!phone) {
    errors.phone = 'Please enter a valid phone number so our team can contact you.';
  } else if (!isValidPhone(phone)) {
    errors.phone = 'Enter a valid phone number (7 to 15 digits).';
  }

  if (email && !isValidEmail(email)) {
    errors.email = 'Please enter a valid email address or leave it blank.';
  }

  if (!message || message.length < 5) {
    errors.message = 'Please describe your medicine or prescription requirements.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      fullName,
      phone,
      email,
      serviceType,
      deliveryArea,
      message,
    },
  };
}

export interface FileMeta {
  name: string;
  type: string;
  size: number;
}

export function validatePrescriptionFile(file: FileMeta): { valid: boolean; error?: string } {
  if (!file || typeof file.name !== 'string') {
    return { valid: false, error: 'Invalid file selected.' };
  }

  const lowerName = file.name.toLowerCase();
  const hasAllowedExtension = ALLOWED_PRESCRIPTION_EXTENSIONS.some((ext) =>
    lowerName.endsWith(ext)
  );
  const hasAllowedMime = (ALLOWED_PRESCRIPTION_MIME_TYPES as readonly string[]).includes(
    file.type
  );

  if (!hasAllowedExtension || !hasAllowedMime) {
    return {
      valid: false,
      error: 'Please upload a PDF, JPG, PNG, or WEBP prescription file.',
    };
  }

  if (file.size <= 0) {
    return { valid: false, error: 'The selected file appears to be empty.' };
  }

  if (file.size > MAX_PRESCRIPTION_BYTES) {
    return {
      valid: false,
      error: 'Prescription attachment must be 5 MB or smaller.',
    };
  }

  return { valid: true };
}

export function checkFileSignature(bytes: Uint8Array, mimeType: string): boolean {
  if (bytes.length < 4) return false;

  if (mimeType === 'application/pdf') {
    // %PDF-
    return bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;
  }

  if (mimeType === 'image/jpeg') {
    return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }

  if (mimeType === 'image/png') {
    return (
      bytes.length >= 8 &&
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47 &&
      bytes[4] === 0x0d &&
      bytes[5] === 0x0a &&
      bytes[6] === 0x1a &&
      bytes[7] === 0x0a
    );
  }

  if (mimeType === 'image/webp') {
    // RIFF....WEBP
    return (
      bytes.length >= 12 &&
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46 &&
      bytes[8] === 0x57 &&
      bytes[9] === 0x45 &&
      bytes[10] === 0x42 &&
      bytes[11] === 0x50
    );
  }

  return false;
}
