'use client';

import { useState } from 'react';
import { Mail, Phone, User, Send, CheckCircle2 } from 'lucide-react';

interface DetailsInquiryFormProps {
  propertyName: string;
  developer: string;
  propertyId: string;
}

export default function DetailsInquiryForm({
  propertyName,
  developer,
  propertyId,
}: DetailsInquiryFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: `Hi Red Orange, I am interested in inquiring about ${propertyName} by ${developer} (Property ID: ${propertyId}). Please send the brochure, layout plan, and price details.`,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Please fill in your name and phone number.');
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-emerald-50 border border-emerald-200/50 p-6 text-center space-y-4 animate-scale-in">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 animate-bounce">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <div className="space-y-1.5">
          <h3 className="font-bold text-neutral-900 text-base font-poppins">Inquiry Submitted!</h3>
          <p className="text-xs text-neutral-500 leading-relaxed max-w-[260px] mx-auto">
            Thank you, <strong className="text-neutral-800 font-bold">{formData.name}</strong>. Our real estate specialist will reach out to you within the next 30 minutes.
          </p>
        </div>
        <button
          onClick={() => setSubmitted(false)}
          className="text-xs font-semibold text-primary-500 hover:text-primary-600 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
      {/* Name Input */}
      <div className="relative">
        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
        <input
          type="text"
          placeholder="Your Full Name *"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full pl-10 pr-4 py-3 bg-neutral-50 rounded-xl border border-neutral-200 text-xs placeholder-neutral-400 focus:outline-none focus:border-primary-500 focus:bg-white transition-colors"
        />
      </div>

      {/* Email Input */}
      <div className="relative">
        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
        <input
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full pl-10 pr-4 py-3 bg-neutral-50 rounded-xl border border-neutral-200 text-xs placeholder-neutral-400 focus:outline-none focus:border-primary-500 focus:bg-white transition-colors"
        />
      </div>

      {/* Phone Input */}
      <div className="relative">
        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
        <input
          type="tel"
          placeholder="Phone Number *"
          required
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="w-full pl-10 pr-4 py-3 bg-neutral-50 rounded-xl border border-neutral-200 text-xs placeholder-neutral-400 focus:outline-none focus:border-primary-500 focus:bg-white transition-colors"
        />
      </div>

      {/* Custom Message */}
      <div className="space-y-1">
        <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest leading-none">
          Custom Inquiry
        </label>
        <textarea
          rows={3}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full p-3.5 bg-neutral-50 rounded-xl border border-neutral-200 text-xs text-neutral-700 focus:outline-none focus:border-primary-500 focus:bg-white transition-colors resize-none leading-relaxed"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary-500 hover:bg-primary-600 disabled:bg-neutral-300 py-3 text-xs font-bold text-white shadow-md hover:shadow-primary-500/25 transition-all cursor-pointer"
      >
        {isSubmitting ? (
          <span>Submitting Inquiry...</span>
        ) : (
          <>
            <Send className="h-3.5 w-3.5" />
            Send Inquiry Request
          </>
        )}
      </button>
    </form>
  );
}
