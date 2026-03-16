import { useState } from 'react';

const INTEREST_OPTIONS = [
  'Electric two-wheeler launch updates',
  'Fleet & B2B partnership opportunities',
  'Multi-brand dealership collaboration',
  'Strategic consulting services',
  'Technology partnership possibilities',
  'Investment opportunities',
  'Media & press enquiries',
  'General enquiry',
];

interface ContactFormProps {
  setIsSubmitted: (v: boolean) => void;
  setActivePolicy: (v: 'privacy' | 'terms') => void;
}

export function ContactForm({ setIsSubmitted, setActivePolicy }: ContactFormProps) {
  const [fullName, setFullName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [email, setEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [contactConsent, setContactConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const toggleInterest = (option: string) => {
    setInterests(prev =>
      prev.includes(option) ? prev.filter(i => i !== option) : [...prev, option]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          organisation,
          email,
          contact_number: contactNumber,
          interests,
          message,
          privacy_accepted: privacyAccepted,
          contact_consent: contactConsent,
        }),
      });
      if (res.ok) {
        setIsSubmitted(true);
      } else {
        setSubmitError('Something went wrong. Please try again.');
      }
    } catch {
      setSubmitError('Unable to submit. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = "w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500";

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Full Name *</label>
          <input type="text" className={inputClass} required value={fullName} onChange={e => setFullName(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Organisation</label>
          <input type="text" className={inputClass} value={organisation} onChange={e => setOrganisation(e.target.value)} />
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Email Address *</label>
          <input type="email" className={inputClass} required value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Contact Number</label>
          <input type="tel" className={inputClass} value={contactNumber} onChange={e => setContactNumber(e.target.value)} />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-3">I'm interested in:</label>
        <div className="grid sm:grid-cols-2 gap-3">
          {INTEREST_OPTIONS.map((option) => (
            <label key={option} className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center w-5 h-5 border border-zinc-300 dark:border-zinc-700 rounded bg-zinc-50 dark:bg-zinc-900 group-hover:border-brand-500 transition-colors shrink-0">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={interests.includes(option)}
                  onChange={() => toggleInterest(option)}
                />
                <div className={`w-3 h-3 bg-brand-500 rounded-sm ${interests.includes(option) ? 'block' : 'hidden'}`}></div>
              </div>
              <span className="text-sm text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">{option}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Tell us more about your interest *</label>
        <textarea rows={4} className={`${inputClass} resize-none`} required value={message} onChange={e => setMessage(e.target.value)} />
      </div>

      <div className="space-y-4 mb-6">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={privacyAccepted}
            onChange={e => setPrivacyAccepted(e.target.checked)}
            className="mt-1 w-4 h-4 text-brand-500 bg-zinc-50 border-zinc-300 rounded focus:ring-brand-500 dark:bg-zinc-900 dark:border-zinc-700"
          />
          <span className="text-sm text-zinc-600 dark:text-zinc-400">
            I accept the{' '}
            <button type="button" onClick={() => setActivePolicy('privacy')} className="text-brand-500 hover:underline">Privacy Policy</button>
            {' '}&{' '}
            <button type="button" onClick={() => setActivePolicy('terms')} className="text-brand-500 hover:underline">Terms & Conditions</button>. *
          </span>
        </label>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={contactConsent}
            onChange={e => setContactConsent(e.target.checked)}
            className="mt-1 w-4 h-4 text-brand-500 bg-zinc-50 border-zinc-300 rounded focus:ring-brand-500 dark:bg-zinc-900 dark:border-zinc-700"
          />
          <span className="text-sm text-zinc-600 dark:text-zinc-400">
            I consent to Fulcrum Mobility contacting me regarding my enquiry using the information provided.
          </span>
        </label>
      </div>

      {submitError && (
        <p className="text-red-500 text-sm bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg px-4 py-2">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-medium rounded-xl hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? 'Submitting...' : 'Submit Enquiry'}
      </button>
      <p className="text-xs text-zinc-500 text-center mt-4">We respond to all enquiries within 24 hours during business days.</p>
    </form>
  );
}
