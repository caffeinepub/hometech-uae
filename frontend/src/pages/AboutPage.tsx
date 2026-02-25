import { useEffect, useRef } from 'react';
import { Link } from '@tanstack/react-router';
import { Target, Eye, Award, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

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

const VALUES = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'Providing high-quality and affordable home appliances across UAE.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description: 'To be the most trusted home appliance retailer in the Middle East.',
  },
  {
    icon: Award,
    title: 'Quality First',
    description: 'Every product is sourced from authorized distributors with full warranty.',
  },
  {
    icon: Users,
    title: 'Customer Focus',
    description: 'We put our customers at the heart of everything we do.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-background">
      {/* Hero Banner */}
      <section className="relative w-full" style={{ aspectRatio: '16/9', maxHeight: '60vh', minHeight: '300px' }}>
        <img
          src="/assets/generated/about-banner.dim_1920x1080.png"
          alt="About HomeTech UAE"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-lg animate-fade-in-up">
              <p className="text-uae-green text-sm font-semibold uppercase tracking-widest mb-3">
                About Us
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
                Our Story
              </h1>
              <p className="text-white/70 text-base leading-relaxed">
                Bringing premium home appliances to every home across the UAE.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <SectionReveal>
              <div className="space-y-6">
                <div>
                  <p className="text-uae-green text-sm font-semibold uppercase tracking-widest mb-2">
                    Who We Are
                  </p>
                  <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                    HomeTech UAE — Your Trusted Appliance Partner
                  </h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  HomeTech UAE was founded with a simple but powerful vision: to make premium home appliances accessible to every household across the UAE. Based in Al Ain, Abu Dhabi, we are a dedicated team of home technology enthusiasts who believe that quality home appliances shouldn't come with a premium price tag.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  From our home in Al Ain, Abu Dhabi, we've grown into one of the UAE's most trusted online appliance retailers, serving thousands of happy customers across all seven Emirates — from Dubai to Ras Al Khaimah, Sharjah to Fujairah. Our curated selection features only the world's most reputable brands — Samsung, LG, Bosch, Dyson, and more.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  We understand the UAE lifestyle. That's why we offer fast delivery across all Emirates and a dedicated customer support team available via WhatsApp and phone.
                </p>
                <Link to="/shop">
                  <Button className="bg-uae-green hover:bg-uae-green-dark text-white rounded-sm mt-2">
                    Explore Our Products
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </SectionReveal>

            <SectionReveal>
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
                  <img
                    src="/assets/generated/about-banner.dim_1920x1080.png"
                    alt="HomeTech UAE Store"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating stat cards */}
                <div className="absolute -bottom-4 -left-4 bg-uae-green text-white p-4 rounded-lg shadow-lg">
                  <p className="text-2xl font-bold">5000+</p>
                  <p className="text-xs text-white/80">Happy Customers</p>
                </div>
                <div className="absolute -top-4 -right-4 bg-uae-near-black text-white p-4 rounded-lg shadow-lg">
                  <p className="text-2xl font-bold">7</p>
                  <p className="text-xs text-white/80">Emirates Served</p>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Mission Statement Highlight */}
      <section className="py-16 bg-uae-near-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionReveal>
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px flex-1 bg-white/20" />
              <Target className="w-6 h-6 text-uae-green" />
              <div className="h-px flex-1 bg-white/20" />
            </div>
            <p className="text-uae-green text-sm font-semibold uppercase tracking-widest mb-4">
              Our Mission
            </p>
            <blockquote className="font-display text-2xl sm:text-3xl font-bold text-white leading-relaxed">
              "Providing high-quality and affordable home appliances across UAE."
            </blockquote>
          </SectionReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl font-bold text-foreground mb-2">
                Our Core Values
              </h2>
              <p className="text-muted-foreground">The principles that guide everything we do</p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((value) => (
              <SectionReveal key={value.title}>
                <div className="p-6 rounded-lg border border-border hover:border-uae-green transition-all duration-300 group text-center">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-uae-green/10 mx-auto mb-4 group-hover:bg-uae-green/20 transition-colors">
                    <value.icon className="w-6 h-6 text-uae-green" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* UAE Coverage */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="text-center mb-8">
              <h2 className="font-display text-3xl font-bold text-foreground mb-2">
                Serving All UAE Emirates
              </h2>
              <p className="text-muted-foreground">
                Based in Al Ain, Abu Dhabi — delivering to every corner of the UAE
              </p>
            </div>
          </SectionReveal>

          <SectionReveal>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
              {['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain'].map((emirate) => (
                <div
                  key={emirate}
                  className="flex items-center justify-center p-3 bg-card border border-border rounded-lg text-center"
                >
                  <span className="text-sm font-medium text-foreground">{emirate}</span>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
