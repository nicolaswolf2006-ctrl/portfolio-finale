'use client';

import React, { useState, useRef, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

type FormState = {
  name: string;
  email: string;
  projectType: string;
  message: string;
};

const projectTypes = [
  'Infographic / Data Viz',
  'Reel / Short Video',
  'Meta Ads',
  'Social Posts',
  'Motion Graphics',
  'Brand Identity',
  'Other',
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.animate-in-blur');
    if (!els) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('running');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submit handler — connect to backend/email service here
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 px-6 z-10 border-t border-border"
    >
      {/* Background blob */}
      <div className="absolute top-0 right-0 w-96 h-96 blob-primary pointer-events-none opacity-40" aria-hidden="true" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Copy */}
          <div className="space-y-8">
            <div className="animate-in-blur">
              <p className="text-xs font-mono uppercase tracking-widest text-primary mb-3">
                Get In Touch
              </p>
              <h2 className="font-display font-black text-section-md leading-tight text-foreground">
                Let&apos;s Build
                <br />
                <span className="text-gradient-primary italic">Something Great</span>
              </h2>
            </div>

            <p className="animate-in-blur text-muted-foreground leading-relaxed">
              Whether you need a one-off design piece or an ongoing creative
              partner — I&apos;d love to hear about your project. Fast turnarounds,
              clear communication, zero fluff.
            </p>

            {/* Contact details */}
            <div className="animate-in-blur space-y-4">
              {[
                { icon: 'EnvelopeIcon', label: 'hello@creativefolio.co' },
                { icon: 'MapPinIcon', label: 'Available Worldwide · Remote' },
                { icon: 'ClockIcon', label: 'Typically replies within 24hrs' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-9 h-9 flex-shrink-0 bg-card border border-border flex items-center justify-center" style={{ borderRadius: '4px' }}>
                    <Icon name={item.icon as Parameters<typeof Icon>[0]['name']} size={16} className="text-primary" />
                  </div>
                  <span className="text-sm text-foreground font-medium">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="animate-in-blur flex items-center gap-4 pt-4 border-t border-border">
              {[
                { icon: 'GlobeAltIcon', label: 'Behance' },
                { icon: 'CameraIcon', label: 'Instagram' },
                { icon: 'BriefcaseIcon', label: 'LinkedIn' },
              ].map((s, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
                >
                  <Icon name={s.icon as Parameters<typeof Icon>[0]['name']} size={14} />
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="animate-in-blur">
            {submitted ? (
              <div className="bg-card border border-border p-10 text-center" style={{ borderRadius: '4px' }}>
                <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-5">
                  <Icon name="CheckIcon" size={28} className="text-primary" />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground mb-2">Message Sent!</h3>
                <p className="text-sm text-muted-foreground">
                  Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-card border border-border p-8 space-y-6"
                style={{ borderRadius: '4px' }}
              >
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Alex Johnson"
                    className="w-full bg-input border border-border text-foreground placeholder:text-muted-foreground px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors"
                    style={{ borderRadius: '2px' }}
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    className="w-full bg-input border border-border text-foreground placeholder:text-muted-foreground px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors"
                    style={{ borderRadius: '2px' }}
                  />
                </div>

                {/* Project type */}
                <div className="space-y-2">
                  <label htmlFor="projectType" className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange}
                    className="w-full bg-input border border-border text-foreground px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors appearance-none"
                    style={{ borderRadius: '2px' }}
                  >
                    <option value="" disabled className="bg-card">
                      Select a project type
                    </option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type} className="bg-card">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                    Tell Me About Your Project
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Brief description of what you need, timeline, and budget..."
                    className="w-full bg-input border border-border text-foreground placeholder:text-muted-foreground px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-colors resize-none"
                    style={{ borderRadius: '2px' }}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 text-sm font-semibold tracking-wide hover:bg-accent transition-colors duration-300"
                  style={{ borderRadius: '2px' }}
                >
                  Send Inquiry
                  <Icon name="ArrowRightIcon" size={16} />
                </button>

                <p className="text-xs text-muted-foreground text-center font-mono">
                  No spam. Replies within 24 hours.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}