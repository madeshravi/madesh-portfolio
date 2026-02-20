import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 px-6 md:px-12 lg:px-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 flex items-center gap-2 text-base">
            Designed with <Heart className="w-5 h-5 text-pink-500 fill-pink-500 animate-pulse" /> by{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 font-bold text-lg">
              Madesh R
            </span>
          </p>
          <p className="text-gray-500 text-sm">
            © 2026 All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}