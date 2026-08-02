import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { FiHome, FiAlertCircle } from 'react-icons/fi';

export const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-white text-slate-900">
      <div className="max-w-md w-full text-center p-8 bg-white rounded-2xl border border-slate-300 shadow-xl">
        <div className="mx-auto h-16 w-16 rounded-full bg-slate-100 text-slate-900 border border-slate-300 flex items-center justify-center mb-4">
          <FiAlertCircle className="h-8 w-8 text-slate-900" />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight mb-2 text-slate-900">404</h1>
        <h2 className="text-lg font-extrabold text-slate-900 mb-2">Page Not Found</h2>
        <p className="text-xs text-slate-600 font-medium mb-6 leading-relaxed">
          The requested endpoint or dashboard page does not exist or has been relocated to another URI.
        </p>
        <Link to="/dashboard">
          <Button variant="primary" icon={FiHome} className="w-full">
            Return to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
