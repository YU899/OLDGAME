import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "font-bold rounded-2xl transition-all duration-200 active:scale-95 flex items-center justify-center shadow-md";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-orange-600 border-b-4 border-orange-700 active:border-b-0 active:translate-y-1",
    secondary: "bg-secondary text-white hover:bg-green-600 border-b-4 border-green-700 active:border-b-0 active:translate-y-1",
    danger: "bg-danger text-white hover:bg-red-600 border-b-4 border-red-700 active:border-b-0 active:translate-y-1",
    outline: "bg-white text-primary border-2 border-primary hover:bg-orange-50",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100 shadow-none",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-lg",
    lg: "px-8 py-4 text-xl",
    xl: "px-10 py-6 text-2xl",
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;