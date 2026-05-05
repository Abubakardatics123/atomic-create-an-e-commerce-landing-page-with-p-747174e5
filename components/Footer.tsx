import Link from "next/link";
import { Sparkles, Github, Twitter, Facebook, Instagram } from "lucide-react";

const footerLinks = {
  Shop: ["Electronics", "Clothing", "Footwear", "Accessories", "Sale"],
  Company: ["About Us", "Careers", "Press", "Blog", "Affiliates"],
  Support: ["Help Center", "Track Order", "Returns", "Shipping Info", "Contact Us"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Accessibility"],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Lumé<span className="text-orange-500">Shop</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-5">
              Premium products, unbeatable prices. Your one-stop shop for everything you love.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Twitter, label: "Twitter" },
                { icon: Facebook, label: "Facebook" },
                { icon: Instagram, label: "Instagram" },
                { icon: Github, label: "GitHub" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 bg-white/5 hover:bg-orange-500 rounded-lg flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-semibold text-sm mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm hover:text-orange-400 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p>© {new Date().getFullYear()} LuméShop. All rights reserved.</p>
          <div className="flex items-center gap-2 text-gray-500">
            <span>Secure payments via</span>
            <span className="bg-white/10 text-white text-xs font-bold px-2 py-0.5 rounded">VISA</span>
            <span className="bg-white/10 text-white text-xs font-bold px-2 py-0.5 rounded">MC</span>
            <span className="bg-white/10 text-white text-xs font-bold px-2 py-0.5 rounded">AMEX</span>
            <span className="bg-white/10 text-white text-xs font-bold px-2 py-0.5 rounded">PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
