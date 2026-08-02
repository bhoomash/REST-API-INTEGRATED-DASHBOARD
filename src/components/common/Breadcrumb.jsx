import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiChevronRight, FiHome } from 'react-icons/fi';

export const Breadcrumb = React.memo(() => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  if (pathnames.length === 0) return null;

  return (
    <nav className="flex items-center text-xs font-semibold text-slate-600 mb-2" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1.5">
        <li className="inline-flex items-center">
          <Link to="/dashboard" className="inline-flex items-center text-slate-700 hover:text-blue-600 transition-colors">
            <FiHome className="mr-1.5 h-3.5 w-3.5 text-slate-500" />
            <span>Dashboard</span>
          </Link>
        </li>
        {pathnames.map((name, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;
          const formattedName = name.charAt(0).toUpperCase() + name.slice(1);

          return (
            <li key={name} className="inline-flex items-center">
              <FiChevronRight className="h-3.5 w-3.5 text-slate-400 mx-1" />
              {isLast ? (
                <span className="font-extrabold text-slate-900">{formattedName}</span>
              ) : (
                <Link to={routeTo} className="text-slate-700 hover:text-blue-600 transition-colors">
                  {formattedName}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
});

Breadcrumb.displayName = 'Breadcrumb';
