import React from 'react';

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: React.ReactNode;
}

export const GlassButton: React.FC<GlassButtonProps> = ({ 
  children, 
  variant = 'primary', 
  icon,
  className = '',
  ...props 
}) => {
  const baseStyles = "relative overflow-hidden transition-all duration-300 rounded-full flex items-center justify-center gap-2 font-medium tracking-wide px-6 py-3 backdrop-blur-md";
  
  const variants = {
    primary: "bg-white/20 text-white border border-white/40 hover:bg-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]",
    secondary: "bg-koh-green/80 text-white border border-white/10 hover:bg-koh-green/90 shadow-lg",
    outline: "bg-transparent text-white border border-white/50 hover:bg-white/10",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {icon && <span className="text-lg">{icon}</span>}
      {children}
    </button>
  );
};