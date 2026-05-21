import React from 'react';
import * as Icons from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
}

export default function LucideIcon({ name, className = "w-5 h-5" }: IconProps) {
  // Safe-check the icon component dynamically
  const IconComponent = (Icons as any)[name];
  
  if (!IconComponent) {
    // Return a default terminal/code icon if missing
    return <Icons.Code className={className} />;
  }
  
  return <IconComponent className={className} />;
}
