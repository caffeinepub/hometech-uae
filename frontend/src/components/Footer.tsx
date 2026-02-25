import { Link } from '@tanstack/react-router';
import { Zap, Phone, Mail, MapPin, Heart, User, Truck, Lock, XCircle, MessageCircle } from 'lucide-react';
import { SiInstagram, SiFacebook, SiX } from 'react-icons/si';

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'hometech-uae');

  return (
    <footer className="bg-uae-near-black text-white">
      {/* UAE Flag accent bar */}
      <div className="flex h-1">
        <div className="flex-1 bg-uae-green" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-uae-red" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="space-y-4 lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 bg-uae-green rounded-sm">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-white font-bold text-base tracking-tight">
                  Home<span className="text-uae-green">Tech</span>
                </span>
                <span className="text-uae-red text-[10px] font-medium tracking-widest uppercase">
                  UAE
                </span>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Your trusted partner for premium home appliances across the UAE. Quality you can count on.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-sm bg-white/5 hover:bg-uae-green transition-colors duration-200"
                aria-label="Instagram"
              >
                <SiInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-sm bg-white/5 hover:bg-uae-green transition-colors duration-200"
                aria-label="Facebook"
              >
                <SiFacebook className="w-4 h-4" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-9 h-9 rounded-sm bg-white/5 hover:bg-uae-green transition-colors duration-200"
                aria-label="X (Twitter)"
              >
                <SiX className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { label: 'Home', path: '/' },
                { label: 'Shop', path: '/shop' },
                { label: 'About Us', path: '/about' },
                { label: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/60 hover:text-uae-green text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40">
              Categories
            </h3>
            <ul className="space-y-2">
              {[
                'Kitchen Appliances',
                'Cleaning Appliances',
                'Cooling & Heating',
                'Small Home Appliances',
              ].map((cat) => (
                <li key={cat}>
                  <Link
                    to="/shop"
                    search={{ category: cat }}
                    className="text-white/60 hover:text-uae-green text-sm transition-colors duration-200"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shipping & Payment */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40">
              Shipping & Payment
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Truck className="w-4 h-4 text-uae-green mt-0.5 shrink-0" />
                <span className="text-white/60 text-sm">Free Delivery in Al Ain</span>
              </li>
              <li className="flex items-start gap-3">
                <Lock className="w-4 h-4 text-uae-green mt-0.5 shrink-0" />
                <span className="text-white/60 text-sm">Online Payment Only<br />(Full Advance Required)</span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="w-4 h-4 text-uae-red mt-0.5 shrink-0" />
                <span className="text-white/60 text-sm">No Cash on Delivery</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <User className="w-4 h-4 text-uae-green mt-0.5 shrink-0" />
                <span className="text-white/60 text-sm">Muhammad Ali</span>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 text-[#25D366] mt-0.5 shrink-0" />
                <a
                  href="https://wa.me/971552535847"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 text-sm hover:text-[#25D366] transition-colors duration-200"
                >
                  +971 55 253 5847
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-uae-green mt-0.5 shrink-0" />
                <a
                  href="tel:+971552535847"
                  className="text-white/60 text-sm hover:text-uae-green transition-colors duration-200"
                >
                  +971 55 253 5847
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-uae-green mt-0.5 shrink-0" />
                <a
                  href="mailto:info@Hometechuae971@gmail.com"
                  className="text-white/60 text-sm hover:text-uae-green transition-colors duration-200 break-all"
                >
                  info@Hometechuae971@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-uae-green mt-0.5 shrink-0" />
                <span className="text-white/60 text-sm">
                  HomeTech UAE<br />
                  Al Ain, Abu Dhabi<br />
                  United Arab Emirates
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs">
            © {year} HomeTech UAE. All rights reserved.
          </p>
          <p className="text-white/40 text-xs flex items-center gap-1">
            Built with{' '}
            <Heart className="w-3 h-3 text-uae-red fill-current" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-uae-green hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
