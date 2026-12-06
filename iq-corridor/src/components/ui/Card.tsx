import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

const Card = ({ children, className = '' }: CardProps) => {
  return (
    <div className={`bg-navy/5 rounded-xl shadow-md p-6 hover:shadow-lg transition border border-navy ${className}`}>
      {children}
    </div>
  );
};

export default Card;
