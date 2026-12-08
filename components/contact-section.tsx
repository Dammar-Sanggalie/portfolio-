"use client";

import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle2, MessageSquare, Copy, Check } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { PORTFOLIO_DATA } from "@/data/portfolio-data";
import { submitContactMessage, notifyContactByEmail } from "@/lib/supabase";
import { ScrollReveal } from "@/components/scroll-motion";

export default function ContactSection() {
  const { profile } = PORTFOLIO_DATA;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg("Please fill in your name, email, and message.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await submitContactMessage(formData);
      if (res.success) {
        await notifyContactByEmail(formData);
        setSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setErrorMsg("Failed to send message: " + (res.error || "Please try again."));
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred.";
      setErrorMsg("Something went wrong: " + message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined") {
      navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      formData.subject || "Message from Portfolio Website"
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 bg-olive-950 border-t border-party-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Swiss Editorial Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-party-lime mb-3">
                <span className="w-6 h-[2px] bg-party-lime" />
                <span>06 / Let&apos;s Connect</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-party-cream tracking-tight">
                Let&apos;s Work Together
              </h2>
            </div>
            <p className="text-party-cream/75 text-sm sm:text-base max-w-md leading-relaxed">
              Open to technical discussions, web and mobile engineering collaborations, and cloud training invitations.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Email & Social Profiles (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            {/* Direct Email Card */}
            <div className="p-6 rounded-3xl bg-party-lime text-olive-950 border-2 border-olive-950 party-shadow-ink-lg">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-olive-950 text-party-lime">
                  Direct Email
                </span>
                <Mail className="w-5 h-5 text-olive-950" />
              </div>
              <h3 className="text-xl font-black mb-1 truncate">{profile.email}</h3>
              <p className="text-xs text-olive-950/80 mb-5 font-medium">
                Reach out for project collaborations, technical discussions, or training inquiries.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="px-4 py-2 rounded-xl bg-olive-950 text-party-lime font-bold text-xs uppercase tracking-wide hover:bg-olive-900 transition-colors"
                >
                  Send Email
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3.5 py-2 rounded-xl bg-olive-950/10 text-olive-950 font-mono text-xs font-bold hover:bg-olive-950/20 transition-colors flex items-center gap-1.5"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social & Location Card */}
            <div className="p-6 rounded-3xl bg-party-card border-2 border-party-border party-shadow-ink space-y-3.5">
              <h4 className="text-xs font-mono uppercase tracking-wider text-party-lavender font-bold pb-1">
                Profiles &amp; Location
              </h4>

              {/* LinkedIn */}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-olive-850 border border-party-border hover:border-party-lavender transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-olive-800 text-party-cream group-hover:text-party-lavender">
                    <LinkedinIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-party-cream/60 block">LinkedIn</span>
                    <span className="text-sm font-bold text-party-cream">Dammar Sanggalie</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-party-lavender font-bold">Connect →</span>
              </a>

              {/* GitHub */}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-olive-850 border border-party-border hover:border-party-lime transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-olive-800 text-party-cream group-hover:text-party-lime">
                    <GithubIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-party-cream/60 block">GitHub</span>
                    <span className="text-sm font-bold text-party-cream">Dammar-Sanggalie</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-party-lime font-bold">Explore →</span>
              </a>

              {/* Location */}
              <div className="p-3.5 rounded-2xl bg-olive-850 border border-party-border flex items-center gap-3 text-xs font-mono text-party-cream/80">
                <MapPin className="w-4 h-4 text-party-cream shrink-0" />
                <span>Surabaya, East Java, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Message Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-8 rounded-3xl bg-party-card border-2 border-party-border party-shadow-ink-lg">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-party-border">
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-5 h-5 text-party-lime" />
                  <h3 className="text-xl font-extrabold text-party-cream">
                    Send a Direct Message
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-party-cream/65 px-2.5 py-1 rounded-lg bg-olive-850 border border-party-border">
                  Contact Form
                </span>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-party-lime text-olive-950 flex items-center justify-center mx-auto border-2 border-olive-950 party-shadow-ink">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-2xl font-black text-party-cream">
                    Message Sent
                  </h4>
                  <p className="text-sm text-party-cream/75 max-w-md mx-auto">
                    Thank you for reaching out. Your message has been received and will be reviewed shortly by Dammar Sanggalie.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-2xl bg-olive-850 text-party-lime border border-party-border text-xs font-mono font-bold hover:border-party-lime transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-party-coral/15 border border-party-coral/40 text-party-coral text-xs font-mono space-y-2.5"
                    >
                      <p>{errorMsg}</p>
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-party-coral/20 border border-party-coral/50 hover:bg-party-coral/30 transition-colors font-bold uppercase tracking-wide"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Send via Email Client
                      </a>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono font-semibold text-party-cream/75 mb-1.5 uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-2xl bg-olive-900 border-2 border-party-border text-party-cream placeholder:text-party-cream/40 text-sm focus:outline-none focus:border-party-lime transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono font-semibold text-party-cream/75 mb-1.5 uppercase"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 rounded-2xl bg-olive-900 border-2 border-party-border text-party-cream placeholder:text-party-cream/40 text-sm focus:outline-none focus:border-party-lime transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-mono font-semibold text-party-cream/75 mb-1.5 uppercase"
                    >
                      Subject / Topic
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      placeholder="e.g. Project Collaboration / Training Inquiry"
                      className="w-full px-4 py-3 rounded-2xl bg-olive-900 border-2 border-party-border text-party-cream placeholder:text-party-cream/40 text-sm focus:outline-none focus:border-party-lime transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono font-semibold text-party-cream/75 mb-1.5 uppercase"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Write your message, project details, or discussion schedule..."
                      className="w-full px-4 py-3 rounded-2xl bg-olive-900 border-2 border-party-border text-party-cream placeholder:text-party-cream/40 text-sm focus:outline-none focus:border-party-lime transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-2xl bg-party-lime text-olive-950 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 border-2 border-olive-950 party-shadow-ink hover:bg-party-lime-muted active:translate-x-0.5 active:translate-y-0.5 transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
