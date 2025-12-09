import React from 'react';

interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const ShimmerButton: React.FC<ShimmerButtonProps> = ({ children, className, ...props }) => {
  return (
    <button
      className={`group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-full bg-rose-500 px-8 font-bold text-neutral-50 transition-all duration-300 hover:w-auto hover:bg-rose-600 hover:scale-105 active:scale-95 shadow-xl shadow-rose-200 ${className}`}
      {...props}
    >
      <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(100%)]">
        <div className="relative h-full w-8 bg-white/30" />
      </div>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
};

export default ShimmerButton;