import { useState, useRef, useEffect } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle, Loader2, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useSubmitContactForm } from '../hooks/useQueries';

function SectionReveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) el.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const submitMutation = useSubmitContactForm();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitMutation.mutateAsync({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        timestamp: BigInt(Date.now()),
      });
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch {
      // error handled by mutation state
    }
  };

  return (
    <div className="bg-background">
      {/* Page Header */}
      <div className="bg-uae-near-black py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-uae-green text-sm font-semibold uppercase tracking-widest mb-3 animate-fade-in">
            Get in Touch
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4 animate-fade-in-up">
            Contact Us
          </h1>
          <p className="text-white/60 text-base max-w-md mx-auto animate-fade-in-up">
            We're here to help. Reach out via WhatsApp, phone, or email.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <SectionReveal>
            <div className="space-y-8">
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                  Let's Talk
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Have a question about a product, need help with your order, or just want to say hello? We'd love to hear from you.
                </p>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/971552535847"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 bg-[#25D366]/10 border border-[#25D366]/30 rounded-lg hover:bg-[#25D366]/20 transition-all duration-300 group"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] shrink-0">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-foreground group-hover:text-[#25D366] transition-colors">
                    Chat on WhatsApp
                  </p>
                  <p className="text-sm text-muted-foreground">+971 55 253 5847 — Instant response</p>
                </div>
              </a>

              {/* Contact Details */}
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-uae-green/10 shrink-0">
                    <User className="w-5 h-5 text-uae-green" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">Owner</p>
                    <p className="text-muted-foreground text-sm">Muhammad Ali</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-uae-green/10 shrink-0">
                    <Phone className="w-5 h-5 text-uae-green" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">Phone</p>
                    <a
                      href="tel:+971552535847"
                      className="text-muted-foreground text-sm hover:text-uae-green transition-colors duration-200 block"
                    >
                      +971 55 253 5847
                    </a>
                    <a
                      href="tel:+971552535847"
                      className="text-muted-foreground text-sm hover:text-uae-green transition-colors duration-200 block"
                    >
                      00971 55 253 5847
                    </a>
                    <p className="text-muted-foreground text-xs mt-0.5">Sun–Thu, 9am–6pm GST</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-uae-green/10 shrink-0">
                    <Mail className="w-5 h-5 text-uae-green" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">Email</p>
                    <a
                      href="mailto:info@Hometechuae971@gmail.com"
                      className="text-muted-foreground text-sm hover:text-uae-green transition-colors duration-200 break-all"
                    >
                      info@Hometechuae971@gmail.com
                    </a>
                    <p className="text-muted-foreground text-xs mt-0.5">We reply within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-uae-green/10 shrink-0">
                    <MapPin className="w-5 h-5 text-uae-green" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">Location</p>
                    <p className="text-muted-foreground text-sm">Al Ain, Abu Dhabi</p>
                    <p className="text-muted-foreground text-sm">United Arab Emirates</p>
                    <p className="text-muted-foreground text-xs mt-0.5">Online store — UAE-wide delivery</p>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* Contact Form */}
          <SectionReveal>
            <div className="bg-card border border-border rounded-xl p-8 shadow-card">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-uae-green/10 mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-uae-green" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                    className="border-uae-green text-uae-green hover:bg-uae-green hover:text-white"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="font-display text-xl font-bold text-foreground mb-1">
                      Send a Message
                    </h2>
                    <p className="text-muted-foreground text-sm">Fill in the form and we'll be in touch.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="name" className="text-sm font-medium">
                        Full Name <span className="text-uae-red">*</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ahmed Al Mansouri"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="email" className="text-sm font-medium">
                        Email <span className="text-uae-red">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="ahmed@example.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="phone" className="text-sm font-medium">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+971 55 253 5847"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="message" className="text-sm font-medium">
                      Message <span className="text-uae-red">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help you..."
                      rows={5}
                      required
                    />
                  </div>

                  {submitMutation.isError && (
                    <p className="text-uae-red text-sm">
                      Something went wrong. Please try again.
                    </p>
                  )}

                  <Button
                    type="submit"
                    disabled={submitMutation.isPending}
                    className="w-full bg-uae-green hover:bg-uae-green/90 text-white"
                  >
                    {submitMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </SectionReveal>
        </div>
      </div>

      {/* UAE Coverage Banner */}
      <div className="bg-uae-near-black py-10 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-white/40 text-xs uppercase tracking-widest mb-3">We Deliver Across</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Dubai', 'Abu Dhabi', 'Al Ain', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain'].map((emirate) => (
              <span
                key={emirate}
                className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-white/60 text-sm"
              >
                {emirate}
              </span>
            ))}
          </div>
          <p className="text-white/30 text-xs mt-4">Based in Al Ain, Abu Dhabi — Serving all UAE emirates</p>
        </div>
      </div>
    </div>
  );
}
