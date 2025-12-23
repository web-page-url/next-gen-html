import React from 'react';

interface CyberButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success';
  glow?: boolean;
}

export const CyberButton: React.FC<CyberButtonProps> = ({ 
  children, 
  variant = 'primary', 
  glow = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "relative px-6 py-2 font-cyber font-bold uppercase tracking-wider transition-all duration-200 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed clip-path-polygon";
  
  const variants = {
    primary: "bg-cyan-600 hover:bg-cyan-500 text-white border-2 border-cyan-400",
    secondary: "bg-transparent hover:bg-slate-800 text-cyan-400 border-2 border-cyan-800",
    success: "bg-green-600 hover:bg-green-500 text-white border-2 border-green-400"
  };

  const glowStyle = glow ? (variant === 'success' ? 'shadow-[0_0_15px_rgba(34,197,94,0.6)]' : 'shadow-[0_0_15px_rgba(6,182,212,0.6)]') : '';

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${glowStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};