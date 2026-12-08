import React, { useEffect } from 'react';

interface BrandLoaderProps {
  onComplete?: () => void;
}

export const BrandLoader: React.FC<BrandLoaderProps> = ({ onComplete }) => {
  useEffect(() => {
    onComplete?.();
  }, [onComplete]);

  return null;
};
