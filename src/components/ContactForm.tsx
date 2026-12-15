import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileText,
  Instagram,
  Lock,
  Paperclip,
  Trash2,
} from 'lucide-react';
import {
  SERVICE_TYPES,
  validatePrescriptionFile,
  validateRequestInput,
  type ServiceType,
} from '../lib/validation';

interface ContactFormProps {
  selectedServiceType: ServiceType;
  prefilledArea: string;
}

interface SubmissionReceipt {
  referenceId: string;
  submittedAt: string;
  serviceType: string;
  hasAttachment: boolean;
  attachmentName: string | null;
  fullName: string;
}

export function ContactForm({
  selectedServiceType,
  prefilledArea,
}: ContactFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState<ServiceType>(selectedServiceType);
  const [deliveryArea, setDeliveryArea] = useState(prefilledArea);
  const [message, setMessage] = useState('');
  const [prescriptionFile, setPrescriptionFile] = useState<File | null>(null);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setServiceType(selectedServiceType);
  }, [selectedServiceType]);

  useEffect(() => {
    if (prefilledArea) {
      setDeliveryArea(prefilledArea);
    }
  }, [prefilledArea]);

  const clearFieldError = (field: string) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setPrescriptionFile(null);
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next.prescription;
        return next;
      });
      return;
    }

    const check = validatePrescriptionFile({
      name: file.name,
      type: file.type,
      size: file.size,
    });

    if (!check.valid) {
      setPrescriptionFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setFieldErrors((prev) => ({
        ...prev,
        prescription: check.error ?? 'Invalid prescription file.',
      }));
      return;
    }

    setPrescriptionFile(file);
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.prescription;
      return next;
    });
  };

  const clearFile = () => {
    setPrescriptionFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.prescription;
      return next;
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const clientCheck = validateRequestInput({
      fullName,
      phone,
      email,
      serviceType,
      deliveryArea,
      message,
    });

    const nextErrors: Record<string, string> = { ...clientCheck.errors };

    if (prescriptionFile) {
      const fileCheck = validatePrescriptionFile({
        name: prescriptionFile.name,
        type: prescriptionFile.type,
        size: prescriptionFile.size,
      });
      if (!fileCheck.valid) {
        nextErrors.prescription =
          fileCheck.error ?? 'Invalid prescription attachment.';
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('fullName', clientCheck.sanitized.fullName);
      formData.append('phone', clientCheck.sanitized.phone);
      formData.append('email', clientCheck.sanitized.email);
      formData.append('serviceType', clientCheck.sanitized.serviceType);
      formData.append('deliveryArea', clientCheck.sanitized.deliveryArea);
      formData.append('message', clientCheck.sanitized.message);
      if (prescriptionFile) {
        formData.append('prescription', prescriptionFile);
      }

      const response = await fetch('/api/requests', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors as Record<string, string>);
        }
        const fallbackMessage =
          response.status === 404 || response.status === 405
            ? 'Direct online form submission is unavailable on this static host. Please message our team directly on Instagram (@amirmeds20) or use the live AmirMeds web app.'
            : 'We could not submit your request right now. Please check your details and try again.';
        setServerError(data?.error ?? fallbackMessage);
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        submittedAt: data.submittedAt,
        serviceType: data.serviceType,
        hasAttachment: Boolean(data.hasAttachment),
        attachmentName: data.attachmentName ?? null,
        fullName: clientCheck.sanitized.fullName,
      });

      setFullName('');
      setPhone('');
      setEmail('');
      setDeliveryArea('');
      setMessage('');
      clearFile();
    } catch {
      setServerError(
        'Unable to reach the AmirMeds request service. Please verify your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-gradient-to-b from-[#F8FAF9] to-[#E8F5ED]/75 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Guidance & Official Contact Channels */}
          <div className="lg:col-span-5">
            <div data-anim="section-head">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#C9A84C]" aria-hidden="true" />
                <span className="font-display text-xs font-semibold tracking-[0.16em] text-[#078B45] uppercase">
                  Contact &amp; Order
                </span>
              </div>
              <h2 className="headline-balance font-display text-3xl font-extrabold tracking-tight text-[#073763] sm:text-4xl">
                Your Health Matters. Let&apos;s Make Things Easier.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#354052]">
                Have a prescription or need assistance with your medicines? Get in touch
                with our team.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-[#073763]/12 bg-white p-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F5ED] text-[#078B45]">
                    <Lock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#073763]">
                      Confidential Prescription Handling
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#354052] sm:text-sm">
                      Uploaded prescriptions (PDF, JPG, PNG, or WEBP up to 5 MB) are
                      validated on both your device and our server and used strictly to
                      review and fulfill your medicine request.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#073763]/12 bg-white p-5">
                <h3 className="font-display text-sm font-bold text-[#073763]">
                  Official AmirMeds Social Channel
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#354052] sm:text-sm">
                  Follow updates or connect with our team on Instagram.
                </p>
                <a
                  href="https://www.instagram.com/amirmeds20/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#073763]/15 bg-[#F8FAF9] px-4 py-2 text-sm font-semibold text-[#073763] transition-colors hover:border-[#078B45] hover:bg-[#E8F5ED]"
                >
                  <Instagram className="h-4 w-4 text-[#078B45]" aria-hidden="true" />
                  <span>@amirmeds20 on Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Order / Prescription Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#073763]/12 bg-white p-6 shadow-md sm:p-8">
              {receipt ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-4 text-left"
                  data-testid="request-confirmation"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F5ED] text-[#078B45]">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold text-[#073763]">
                    Request Received
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#354052] sm:text-base">
                    Thank you, <span className="font-semibold text-[#073763]">{receipt.fullName}</span>.
                    Your request has been logged for review by our pharmacy support team.
                  </p>

                  <dl className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-[#073763]/10 bg-[#F8FAF9] p-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-[#354052]/75">
                        Reference ID
                      </dt>
                      <dd className="tabular-nums mt-0.5 font-display font-bold text-[#073763]">
                        {receipt.referenceId}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#354052]/75">
                        Service Requested
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#073763]">
                        {receipt.serviceType}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-medium text-[#354052]/75">
                        Prescription Attachment
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#073763]">
                        {receipt.hasAttachment
                          ? `Verified upload: ${receipt.attachmentName}`
                          : 'No attachment provided'}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#073763]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#073763] transition-colors hover:border-[#078B45] hover:bg-[#E8F5ED] cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {serverError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                    >
                      <AlertCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                        aria-hidden="true"
                      />
                      <span>{serverError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="full-name"
                        className="block font-display text-sm font-semibold text-[#073763]"
                      >
                        Full Name <span className="text-[#078B45]">*</span>
                      </label>
                      <input
                        id="full-name"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          clearFieldError('fullName');
                        }}
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        aria-describedby={
                          fieldErrors.fullName ? 'full-name-error' : undefined
                        }
                        placeholder="e.g. Ayesha Khan"
                        className={`mt-1.5 min-h-[46px] w-full rounded-lg border bg-[#F8FAF9] px-3.5 text-sm text-[#073763] placeholder:text-[#354052]/50 focus:bg-white focus:outline-none focus:ring-2 ${
                          fieldErrors.fullName
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-[#073763]/20 focus:border-[#078B45] focus:ring-[#078B45]/20'
                        }`}
                      />
                      {fieldErrors.fullName && (
                        <p id="full-name-error" className="mt-1.5 text-xs text-red-700">
                          {fieldErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone-number"
                        className="block font-display text-sm font-semibold text-[#073763]"
                      >
                        Phone Number <span className="text-[#078B45]">*</span>
                      </label>
                      <input
                        id="phone-number"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          clearFieldError('phone');
                        }}
                        aria-invalid={Boolean(fieldErrors.phone)}
                        aria-describedby={
                          fieldErrors.phone ? 'phone-number-error' : undefined
                        }
                        placeholder="e.g. +92 300 0000000"
                        className={`mt-1.5 min-h-[46px] w-full rounded-lg border bg-[#F8FAF9] px-3.5 text-sm text-[#073763] placeholder:text-[#354052]/50 focus:bg-white focus:outline-none focus:ring-2 ${
                          fieldErrors.phone
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-[#073763]/20 focus:border-[#078B45] focus:ring-[#078B45]/20'
                        }`}
                      />
                      {fieldErrors.phone && (
                        <p id="phone-number-error" className="mt-1.5 text-xs text-red-700">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email-address"
                        className="block font-display text-sm font-semibold text-[#073763]"
                      >
                        Email Address <span className="text-xs font-normal text-[#354052]/75">(optional)</span>
                      </label>
                      <input
                        id="email-address"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearFieldError('email');
                        }}
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={
                          fieldErrors.email ? 'email-address-error' : undefined
                        }
                        placeholder="you@example.com"
                        className={`mt-1.5 min-h-[46px] w-full rounded-lg border bg-[#F8FAF9] px-3.5 text-sm text-[#073763] placeholder:text-[#354052]/50 focus:bg-white focus:outline-none focus:ring-2 ${
                          fieldErrors.email
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-[#073763]/20 focus:border-[#078B45] focus:ring-[#078B45]/20'
                        }`}
                      />
                      {fieldErrors.email && (
                        <p id="email-address-error" className="mt-1.5 text-xs text-red-700">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="service-type"
                        className="block font-display text-sm font-semibold text-[#073763]"
                      >
                        Service Type
                      </label>
                      <select
                        id="service-type"
                        name="serviceType"
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value as ServiceType)}
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#073763]/20 bg-[#F8FAF9] px-3.5 text-sm text-[#073763] focus:border-[#078B45] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#078B45]/20"
                      >
                        {SERVICE_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="delivery-area"
                      className="block font-display text-sm font-semibold text-[#073763]"
                    >
                      Sector / Neighbourhood <span className="text-xs font-normal text-[#354052]/75">(Rawalpindi &amp; Islamabad)</span>
                    </label>
                    <input
                      id="delivery-area"
                      name="deliveryArea"
                      type="text"
                      value={deliveryArea}
                      onChange={(e) => setDeliveryArea(e.target.value)}
                      placeholder="e.g. F-10 Markaz, Islamabad or Chaklala Scheme III, Rawalpindi"
                      className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#073763]/20 bg-[#F8FAF9] px-3.5 text-sm text-[#073763] placeholder:text-[#354052]/50 focus:border-[#078B45] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#078B45]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-message"
                      className="block font-display text-sm font-semibold text-[#073763]"
                    >
                      Message &amp; Medicine Requirements <span className="text-[#078B45]">*</span>
                    </label>
                    <textarea
                      id="order-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        clearFieldError('message');
                      }}
                      aria-invalid={Boolean(fieldErrors.message)}
                      aria-describedby={
                        fieldErrors.message ? 'order-message-error' : undefined
                      }
                      placeholder="Share the medicines you need, whether you would like daily pill box organization, or any questions for our team..."
                      className={`mt-1.5 w-full rounded-lg border bg-[#F8FAF9] p-3.5 text-sm text-[#073763] placeholder:text-[#354052]/50 focus:bg-white focus:outline-none focus:ring-2 ${
                        fieldErrors.message
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-[#073763]/20 focus:border-[#078B45] focus:ring-[#078B45]/20'
                      }`}
                    />
                    {fieldErrors.message && (
                      <p id="order-message-error" className="mt-1.5 text-xs text-red-700">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="prescription-file"
                      className="block font-display text-sm font-semibold text-[#073763]"
                    >
                      Prescription Attachment{' '}
                      <span className="text-xs font-normal text-[#354052]/75">
                        (optional · PDF, JPG, PNG, WEBP up to 5 MB)
                      </span>
                    </label>

                    <div className="mt-1.5 flex flex-col gap-3 rounded-xl border border-dashed border-[#073763]/25 bg-[#F8FAF9] p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E8F5ED] text-[#078B45]">
                          {prescriptionFile ? (
                            <FileText className="h-5 w-5" aria-hidden="true" />
                          ) : (
                            <Paperclip className="h-5 w-5" aria-hidden="true" />
                          )}
                        </div>
                        <div className="min-w-0">
                          {prescriptionFile ? (
                            <>
                              <p className="truncate text-sm font-semibold text-[#073763]">
                                {prescriptionFile.name}
                              </p>
                              <p className="tabular-nums text-xs text-[#354052]/75">
                                {(prescriptionFile.size / 1024).toFixed(1)} KB
                              </p>
                            </>
                          ) : (
                            <>
                              <p className="text-sm font-medium text-[#073763]">
                                Attach your doctor&apos;s prescription
                              </p>
                              <p className="text-xs text-[#354052]/75">
                                Handled securely and confidentially
                              </p>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <input
                          ref={fileInputRef}
                          id="prescription-file"
                          name="prescription"
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png,.webp"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                        <label
                          htmlFor="prescription-file"
                          className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#073763]/20 bg-white px-4 py-2 text-xs font-semibold text-[#073763] transition-colors hover:border-[#078B45] hover:bg-[#E8F5ED] cursor-pointer whitespace-nowrap"
                        >
                          {prescriptionFile ? 'Replace File' : 'Choose File'}
                        </label>

                        {prescriptionFile && (
                          <button
                            type="button"
                            onClick={clearFile}
                            aria-label="Remove prescription attachment"
                            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-red-200 bg-white text-red-600 transition-colors hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>

                    {fieldErrors.prescription && (
                      <p className="mt-1.5 text-xs text-red-700">
                        {fieldErrors.prescription}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[#078B45] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#046A38] hover:shadow-md disabled:opacity-70 cursor-pointer"
                    >
                      <span>
                        {submitting ? 'Submitting Your Request...' : 'Submit Your Request'}
                      </span>
                      {!submitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
