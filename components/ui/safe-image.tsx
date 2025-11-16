import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}

export function SafeImage({ src, alt, className, width, height }: SafeImageProps) {
  const [error, setError] = useState(false);
  const defaultImage = 'https://images.pexels.com/photos/2434851/pexels-photo-2434851.jpeg';
  
  if (error || !src) {
    return (
      <img
        src={defaultImage}
        alt={alt}
        width={width}
        height={height}
        className={className}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      onError={() => setError(true)}
    />
  );
} 