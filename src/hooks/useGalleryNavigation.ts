import { useEffect, useCallback, Dispatch, SetStateAction } from 'react';

interface UseGalleryNavigationProps {
  activeImage: string | null;
  setActiveImage: Dispatch<SetStateAction<string | null>>;
  gallery: string[];
  onClose: () => void;
}

export function useGalleryNavigation({
  activeImage,
  setActiveImage,
  gallery,
  onClose,
}: UseGalleryNavigationProps) {
  const stepImage = useCallback(
    (direction: 1 | -1) => {
      if (!activeImage || gallery.length === 0) return;

      const currentIndex = gallery.indexOf(activeImage);
      if (currentIndex === -1) return;

      const nextIndex = (currentIndex + direction + gallery.length) % gallery.length;
      setActiveImage(gallery[nextIndex]);
    },
    [activeImage, gallery, setActiveImage]
  );

  const handleNextImage = useCallback(() => stepImage(1), [stepImage]);
  const handlePrevImage = useCallback(() => stepImage(-1), [stepImage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeImage === null) {
        if (e.key === 'Escape') onClose();
        return;
      }

      if (e.key === 'Escape') {
        setActiveImage(null);
        return;
      }
      if (e.key === 'ArrowRight') {
        handleNextImage();
        return;
      }
      if (e.key === 'ArrowLeft') {
        handlePrevImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, activeImage, setActiveImage, handleNextImage, handlePrevImage]);

  return { handleNextImage, handlePrevImage };
}
