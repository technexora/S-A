import React, { useState, useEffect } from 'react';
import { Send, MessageCircle, Mail, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { GROUP_INFO } from '../data/companies';

/**
 * FRONTEND-READY API INTEGRATION POINT
 * --------------------------------------------------------------------------
 * When connecting a backend server or serverless form endpoint (e.g. REST API,
 * Formspree, AWS Lambda, or CRM webhook), configure `VITE_ENQUIRY_API_URL`
 * in `.env` and implement the POST request below.
 *
 * Expected JSON payload:
 * {
 *   name: string,
 *   email: string,
 *   phone: string,
 *   companyName: string,
 *   interestedCompany: string,
 *   interestedProduct: string,
 *   message: string,
 *   intent: 'enquiry' | 'quote',
 *   submittedAt: string (ISO timestamp)
 * }
 */
export async function submitEnquiryToApi(payload) {
  const endpoint = import.meta.env.VITE_ENQUIRY_API_URL;

  if (!endpoint) {
    // No backend endpoint configured: return an explicit frontend-only status
    // instead of pretending the enquiry was transmitted to a server.
    return {
      mode: 'frontend-preview',
      deliveredToServer: false,
      payload,
    };
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Enquiry API responded with status ${response.status}`);
  }

  return {
    mode: 'api',
    deliveredToServer: true,
    data: await response.json().catch(() => null),
    payload,
  };
}

const COMPANY_OPTIONS = [
  'S&A Synergy',
  'S&A Marketing',
  'Advay Bharat Enterprises',
];

export default function EnquiryForm({
  defaultCompany = 'S&A Synergy',
  defaultProduct = '',
  intent = 'enquiry',
  compact = false,
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    companyName: '',
    interestedCompany: COMPANY_OPTIONS.includes(defaultCompany)
      ? defaultCompany
      : 'S&A Synergy',
    interestedProduct: defaultProduct,
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      interestedCompany: COMPANY_OPTIONS.includes(defaultCompany)
        ? defaultCompany
        : prev.interestedCompany,
      interestedProduct: defaultProduct || prev.interestedProduct,
    }));
  }, [defaultCompany, defaultProduct]);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid business or personal email address.';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid 10–15 digit phone number.';
    }
    if (!formData.companyName.trim()) {
      nextErrors.companyName = 'Please enter your business or organization name.';
    }
    if (!formData.interestedCompany) {
      nextErrors.interestedCompany = 'Please select the relevant S&A group company.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please include your requirement details (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildWhatsappUrl = (data = formData) => {
    const lines = [
      `Hello S&A Sanergy Team (${intent === 'quote' ? 'Quote Request' : 'Business Enquiry'}),`,
      `Name: ${data.name || '-'}`,
      `Business: ${data.companyName || '-'}`,
      `Phone: ${data.phone || '-'}`,
      `Email: ${data.email || '-'}`,
      `Interested Company: ${data.interestedCompany}`,
      `Product: ${data.interestedProduct || 'General Catalogue'}`,
      `Requirement: ${data.message || '-'}`,
    ];
    return `https://wa.me/${GROUP_INFO.primaryWhatsapp}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const buildMailtoUrl = (data = formData) => {
    const subject = `[${intent === 'quote' ? 'Quote Request' : 'Enquiry'}] ${
      data.interestedCompany
    }${data.interestedProduct ? ` - ${data.interestedProduct}` : ''}`;
    const body = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Company Name: ${data.companyName}`,
      `Interested Company: ${data.interestedCompany}`,
      `Interested Product: ${data.interestedProduct || 'Not specified'}`,
      '',
      'Message:',
      data.message,
    ].join('\n');
    return `mailto:advaybharatent@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        intent,
        submittedAt: new Date().toISOString(),
      };
      const result = await submitEnquiryToApi(payload);
      setSubmitResult(result);
    } catch (err) {
      setApiError(
        err.message || 'Unable to reach the configured enquiry endpoint. Please use WhatsApp or Email below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (field) =>
    `w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-navy-900 placeholder:text-silver-400 transition focus:outline-none focus:ring-2 ${
      errors[field]
        ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
        : 'border-silver-200 focus:border-royal-500 focus:ring-royal-500/20'
    }`;

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8">
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-royal-600/10 px-3 py-1 text-xs font-semibold text-royal-700">
          {intent === 'quote' ? 'Request a Business Quote' : 'Product & Business Enquiry'}
        </span>
        <h3 className="mt-3 font-display text-2xl font-bold text-navy-900">
          {compact ? 'Send an Enquiry' : 'Get in Touch with Our Team'}
        </h3>
        <p className="mt-1.5 text-sm text-silver-500">
          All fields are validated before preparing your enquiry. Direct WhatsApp &amp; Email dispatch are available immediately.
        </p>
      </div>

      {submitResult ? (
        <div className="space-y-5 rounded-2xl border border-royal-500/25 bg-royal-600/5 p-6">
          <div className="flex items-start gap-3">
            {submitResult.deliveredToServer ? (
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
            ) : (
              <Info className="mt-0.5 h-6 w-6 shrink-0 text-royal-600" />
            )}
            <div>
              <h4 className="font-display text-lg font-bold text-navy-900">
                {submitResult.deliveredToServer
                  ? 'Enquiry Sent Successfully'
                  : 'Enquiry Validated (Frontend-Ready Mode)'}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-navy-700">
                {submitResult.deliveredToServer
                  ? 'Your enquiry has been transmitted to the configured server endpoint.'
                  : 'No backend API endpoint (VITE_ENQUIRY_API_URL) is currently connected, so this form did not transmit data to a remote server. Your validated enquiry is ready to send right now via WhatsApp or Email:'}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-silver-200 bg-white p-4 text-xs text-navy-800 space-y-1">
            <div>
              <strong>Division:</strong> {submitResult.payload.interestedCompany}
            </div>
            <div>
              <strong>Product:</strong> {submitResult.payload.interestedProduct || 'General'}
            </div>
            <div>
              <strong>Contact:</strong> {submitResult.payload.name} ({submitResult.payload.phone})
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsappUrl(submitResult.payload)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Send via WhatsApp
            </a>
            <a
              href={buildMailtoUrl(submitResult.payload)}
              className="btn-primary py-2.5 px-5 text-xs"
            >
              <Mail className="h-4 w-4" />
              Send via Email Client
            </a>
            <button
              type="button"
              onClick={() => setSubmitResult(null)}
              className="btn-secondary py-2.5 px-4 text-xs"
            >
              Edit Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {apiError && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{apiError}</span>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="enquiry-name" className="mb-1.5 block text-xs font-semibold text-navy-800">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="enquiry-name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                className={inputClass('name')}
              />
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="enquiry-email" className="mb-1.5 block text-xs font-semibold text-navy-800">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="enquiry-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@company.com"
                className={inputClass('email')}
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="enquiry-phone" className="mb-1.5 block text-xs font-semibold text-navy-800">
                Phone / Mobile <span className="text-red-500">*</span>
              </label>
              <input
                id="enquiry-phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98XXXXXXXX"
                className={inputClass('phone')}
              />
              {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="enquiry-company" className="mb-1.5 block text-xs font-semibold text-navy-800">
                Your Company Name <span className="text-red-500">*</span>
              </label>
              <input
                id="enquiry-company"
                name="companyName"
                type="text"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Organization / Firm Name"
                className={inputClass('companyName')}
              />
              {errors.companyName && (
                <p className="mt-1 text-xs text-red-600">{errors.companyName}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="enquiry-interested-company"
                className="mb-1.5 block text-xs font-semibold text-navy-800"
              >
                Interested Company <span className="text-red-500">*</span>
              </label>
              <select
                id="enquiry-interested-company"
                name="interestedCompany"
                value={formData.interestedCompany}
                onChange={handleChange}
                className={inputClass('interestedCompany')}
              >
                <option value="S&A Synergy">S&amp;A Synergy (Fibre Glass &amp; Insulation)</option>
                <option value="S&A Marketing">S&amp;A Marketing (Industrial Supplies)</option>
                <option value="Advay Bharat Enterprises">Advay Bharat Enterprises (COZIANA COMFORT)</option>
              </select>
              {errors.interestedCompany && (
                <p className="mt-1 text-xs text-red-600">{errors.interestedCompany}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="enquiry-interested-product"
                className="mb-1.5 block text-xs font-semibold text-navy-800"
              >
                Interested Product
              </label>
              <input
                id="enquiry-interested-product"
                name="interestedProduct"
                type="text"
                value={formData.interestedProduct}
                onChange={handleChange}
                placeholder="Product name or category (optional)"
                className={inputClass('interestedProduct')}
              />
            </div>
          </div>

          <div>
            <label htmlFor="enquiry-message" className="mb-1.5 block text-xs font-semibold text-navy-800">
              Requirement / Message <span className="text-red-500">*</span>
            </label>
            <textarea
              id="enquiry-message"
              name="message"
              rows={compact ? 3 : 4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Share quantity, specifications, delivery location, or custom requirements..."
              className={inputClass('message')}
            />
            {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button type="submit" disabled={submitting} className="btn-primary flex-1 sm:flex-initial">
              <Send className="h-4 w-4" />
              {submitting ? 'Validating...' : intent === 'quote' ? 'Prepare Quote Request' : 'Validate & Send Enquiry'}
            </button>

            <a
              href={buildWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-600/25 bg-emerald-50 px-5 py-3.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-600 hover:text-white sm:flex-initial"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Enquiry
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
