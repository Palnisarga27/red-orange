'use client';

import { useState } from 'react';
import { Mail, Phone, User, MessageSquare, Send, CheckCircle2 } from 'lucide-react';

export default function ContactFormClient() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.message) {
      alert('Please fill out all required fields.');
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
      <div className="rounded-3xl bg-emerald-50 border border-emerald-200/50 p-8 text-center space-y-5 animate-scale-in">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 animate-bounce">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <div className="space-y-2">
          <h3 className="font-extrabold text-neutral-900 text-xl font-poppins">Message Sent!</h3>
          <p className="text-sm text-neutral-500 leading-relaxed max-w-sm mx-auto">
            Thank you, <strong className="text-neutral-800 font-bold">{formData.name}</strong>. Your message regarding *{formData.subject}* has been successfully received. We will reach back to you shortly.
          </p>
        </div>
        <button
          onClick={() => setSubmitted(false)}
          className="rounded-xl border border-neutral-200 bg-white px-5 py-2.5 text-xs font-bold text-neutral-600 hover:bg-neutral-50 hover:border-neutral-300 transition-all cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-white rounded-3xl border border-neutral-200/60 p-6 sm:p-8 shadow-sm animate-fade-in">
      <div className="space-y-1">
        <h3 className="text-base font-extrabold text-neutral-900 font-poppins">Send a Message</h3>
        <p className="text-[11px] text-neutral-400 font-light">Fill out your requirements and we will catalog custom listings for you.</p>
      </div>

      {/* Name */}
      <div className="relative">
        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
        <input
          type="text"
          placeholder="Your Full Name *"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full pl-10 pr-4 py-3.5 bg-neutral-50 rounded-xl border border-neutral-200 text-xs placeholder-neutral-400 focus:outline-none focus:border-primary-500 focus:bg-white transition-colors"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Email */}
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full pl-10 pr-4 py-3.5 bg-neutral-50 rounded-xl border border-neutral-200 text-xs placeholder-neutral-400 focus:outline-none focus:border-primary-500 focus:bg-white transition-colors"
          />
        </div>

        {/* Phone */}
        <div className="relative">
          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            type="tel"
            placeholder="Phone Number *"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full pl-10 pr-4 py-3.5 bg-neutral-50 rounded-xl border border-neutral-200 text-xs placeholder-neutral-400 focus:outline-none focus:border-primary-500 focus:bg-white transition-colors"
          />
        </div>
      </div>

      {/* Subject Dropdown */}
      <div className="relative flex items-center">
        <MessageSquare className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400 pointer-events-none" />
        <select
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          className="w-full pl-10 pr-4 py-3.5 bg-neutral-50 rounded-xl border border-neutral-200 text-xs text-neutral-800 focus:outline-none focus:border-primary-500 focus:bg-white transition-colors cursor-pointer focus:ring-0"
        >
          <option value="General Inquiry">General Inquiry</option>
          <option value="Schedule Site Visit">Schedule Site Visit</option>
          <option value="List My Property">List My Property / Sell</option>
          <option value="Developer Partnership">Developer Partnership</option>
        </select>
      </div>

      {/* Message Text */}
      <div>
        <textarea
          rows={4}
          placeholder="Tell us about your requirements (e.g. plot size, BHK config, preferred developer)... *"
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full p-4 bg-neutral-50 rounded-xl border border-neutral-200 text-xs text-neutral-700 placeholder-neutral-400 focus:outline-none focus:border-primary-500 focus:bg-white transition-colors resize-none leading-relaxed"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary-500 hover:bg-primary-600 disabled:bg-neutral-300 py-3.5 text-xs font-bold text-white shadow-md hover:shadow-primary-500/25 transition-all cursor-pointer"
      >
        {isSubmitting ? (
          <span>Sending Message...</span>
        ) : (
          <>
            <Send className="h-3.5 w-3.5" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}
