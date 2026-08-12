import { MessageCircle } from "lucide-react";
import { SiInstagram, SiFacebook } from "react-icons/si";

import { siteConfig } from "@/config/site.config";

export default function Footer() {
  return (
    <footer className="bg-bune-espresso/30 border-t border-bune-cream/10 pt-16 pb-8">
      <div className="container">
        <div className="grid sm:grid-cols-3 gap-10 mb-12">
          <div>
            <span className="font-display text-2xl font-bold">
              {siteConfig.brand.name}
            </span>
            <p className="font-body text-sm text-bune-cream/60 mt-3 leading-relaxed max-w-xs">
              {siteConfig.brand.tagline}
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">روابط سريعة</h4>
            <ul className="space-y-2.5">
              {siteConfig.footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-bune-cream/60 hover:text-bune-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">تابعونا</h4>
            <div className="flex gap-3">
              <a
  href={siteConfig.contact.instagram}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Instagram"
  className="w-10 h-10 flex items-center justify-center rounded-full bg-bune-cream/5 hover:bg-bune-ember transition-colors"
>
  <SiInstagram size={18} />
</a>
              <a
  href={siteConfig.social.facebook}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Facebook"
  className="w-10 h-10 flex items-center justify-center rounded-full bg-bune-cream/5 hover:bg-bune-ember transition-colors"
>
  <SiFacebook size={18} />
</a>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-bune-cream/5 hover:bg-bune-ember transition-colors"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-bune-cream/10 text-center">
          <p className="font-body text-xs text-bune-cream/40">
            © {new Date().getFullYear()} {siteConfig.brand.name}. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}