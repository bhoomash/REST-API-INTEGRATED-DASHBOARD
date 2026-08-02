import React from 'react';

export const Footer = React.memo(() => {
  return (
    <footer className="py-4 px-6 border-t border-slate-200 text-xs text-slate-600 font-medium flex flex-col sm:flex-row items-center justify-between gap-2 bg-white">
      <div>
        <span>&copy; {new Date().getFullYear()} HexaVision Systems Inc. All rights reserved.</span>
      </div>
      <div className="flex items-center gap-4">
        <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-slate-900 transition-colors font-bold">
          Privacy Policy
        </a>
        <a href="#terms" onClick={(e) => e.preventDefault()} className="hover:text-slate-900 transition-colors font-bold">
          Terms of Service
        </a>
        <a href="#support" onClick={(e) => e.preventDefault()} className="hover:text-slate-900 transition-colors font-bold">
          API Status: <span className="font-extrabold text-slate-900">Operational</span>
        </a>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';
