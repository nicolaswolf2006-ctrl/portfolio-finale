import React from 'react';
import * as HeroiconsOutline from '@heroicons/react/24/outline';
import * as HeroiconsSolid from '@heroicons/react/24/solid';

type IconName = string;

interface AppIconProps {
  name: IconName;
  size?: number;
  className?: string;
  variant?: 'outline' | 'solid';
}

export default function AppIcon({ name, size = 24, className, variant = 'outline' }: AppIconProps) {
  const icons = variant === 'solid' ? HeroiconsSolid : HeroiconsOutline;
  const IconComponent = (icons as Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>>)[name];
  
  if (!IconComponent) {
    return <span className={className} style={{ width: size, height: size, display: 'inline-block' }} />;
  }
  
  return <IconComponent className={className} style={{ width: size, height: size }} />;
}
