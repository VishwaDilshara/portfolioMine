import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative py-8 px-6 border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} Alex Morgan. All rights reserved.
          </p>
          
          <p className="flex items-center gap-2 text-slate-400 text-sm">
            Crafted with <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" /> and code
          </p>
        </div>
      </div>
    </footer>
  );
}
