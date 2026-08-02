import React, { useState } from 'react';

export const Avatar = React.memo(({ src, name = 'User', size = 'md', className = '' }) => {
  const [imageError, setImageError] = useState(false);

  const sizes = {
    sm: 'h-7 w-7 text-xs',
    md: 'h-9 w-9 text-sm',
    lg: 'h-12 w-12 text-base',
    xl: 'h-16 w-16 text-lg',
  };

  const getInitials = (str) => {
    if (!str) return 'U';
    const parts = str.trim().split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return parts[0].substring(0, 2).toUpperCase();
  };

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 rounded-full bg-slate-100 text-slate-900 font-extrabold overflow-hidden select-none border border-slate-300 ${sizes[size]} ${className}`}>
      {src && !imageError ? (
        <img
          src={src}
          alt={name}
          onError={() => setImageError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span>{getInitials(name)}</span>
      )}
    </div>
  );
});

Avatar.displayName = 'Avatar';
