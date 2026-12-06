import { ReactNode } from 'react';

interface SectionTitleProps {
  children: ReactNode;
  className?: string;
}

const SectionTitle = ({ children, className = '' }: SectionTitleProps) => {
  return (
    <h2 className={`text-3xl md:text-4xl font-bold text-navy text-center mb-8 ${className}`}>
      {children}
    </h2>
  );
};

export default SectionTitle;
