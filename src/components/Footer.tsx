import React from 'react';
import { Mail, Phone, MapPin, ShieldCheck, Heart, Sparkles, Send } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800" id="shared-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Brand details */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center">
                <span className="font-serif text-xl font-bold text-white">F</span>
              </div>
              <span className="text-xl font-bold tracking-tight font-serif text-white">FoodMart</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Premium, organic, farm-to-table grocer bringing fresh orchards directly to suburban households with 100% carbon-neutral hyperlocal logistics.
            </p>
            <div className="flex space-x-3 text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-xs text-slate-400 font-medium">Safe Food Alliance Member</span>
            </div>
          </div>

          {/* Column 2: Department Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 font-serif">Departments</h3>
            <ul className="space-y-2.5 text-sm">
              <li><button onClick={() => onNavigate('storefront')} className="hover:text-emerald-400 transition-colors bg-transparent border-none p-0 cursor-pointer">Organic Produce</button></li>
              <li><button onClick={() => onNavigate('storefront')} className="hover:text-emerald-400 transition-colors bg-transparent border-none p-0 cursor-pointer">Grass-fed Dairy & Eggs</button></li>
              <li><button onClick={() => onNavigate('storefront')} className="hover:text-emerald-400 transition-colors bg-transparent border-none p-0 cursor-pointer">Artisanal Sourdough Bakery</button></li>
              <li><button onClick={() => onNavigate('storefront')} className="hover:text-emerald-400 transition-colors bg-transparent border-none p-0 cursor-pointer">Local Grazed Meats</button></li>
              <li><button onClick={() => onNavigate('storefront')} className="hover:text-emerald-400 transition-colors bg-transparent border-none p-0 cursor-pointer">Healthy Snacks & Nuts</button></li>
            </ul>
          </div>

          {/* Column 3: Contact & Info */}
          <div className="space-y-3.5">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 font-serif">Contact Orchard</h3>
            <div className="flex items-start gap-2.5 text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Orchard Green Block A, Silicon Valley Drive, CA 94025</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-slate-400">
              <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>1800-FOODMART (Toll Free)</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-slate-400">
              <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>fresh@foodmart.com</span>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-1 font-serif">Fresh Newsletters</h3>
            <p className="text-xs text-slate-400">Sign up for fresh delivery alert, coupon releases, and local farmer highlights.</p>
            
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                placeholder="Enter email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 focus:border-emerald-500 focus:outline-none rounded-xl py-2.5 pl-4 pr-10 text-sm text-white"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 p-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            {subscribed && (
              <p className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                <span>Subscription successful! Coupon sent.</span>
              </p>
            )}
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <div className="flex items-center space-x-1.5">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
            <span>by FoodMart Orchards Cooperative.</span>
          </div>
          <div className="flex space-x-6">
            <a href="#privacy" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-slate-400 transition-colors">Terms of Use</a>
            <a href="#cookies" className="hover:text-slate-400 transition-colors">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
