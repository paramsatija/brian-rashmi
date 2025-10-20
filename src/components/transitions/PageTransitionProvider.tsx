'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import LoadingScreen from './LoadingScreen';

/**
 * PageTransitionProvider
 * 
 * Manages global page transition state
 * Provides context for triggering loading screens during navigation
 */

interface PageTransitionContextType {
  startTransition: (pageName: string) => Promise<void>;
  isTransitioning: boolean;
  currentPage: string;
}

const PageTransitionContext = createContext<PageTransitionContextType>({
  startTransition: async () => {},
  isTransitioning: false,
  currentPage: 'Home',
});

export const usePageTransition = () => useContext(PageTransitionContext);

interface PageTransitionProviderProps {
  children: ReactNode;
  initialPage?: string;
}

export default function PageTransitionProvider({ 
  children, 
  initialPage = 'Home' 
}: PageTransitionProviderProps) {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [currentPage, setCurrentPage] = useState(initialPage);

  const startTransition = useCallback(async (pageName: string) => {
    setCurrentPage(pageName);
    setIsTransitioning(true);

    // Transition duration: 1.2s total
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setIsTransitioning(false);
        resolve();
      }, 1200); // 1.2 seconds
    });
  }, []);

  return (
    <PageTransitionContext.Provider
      value={{
        startTransition,
        isTransitioning,
        currentPage,
      }}
    >
      <LoadingScreen isLoading={isTransitioning} pageName={currentPage} />
      {children}
    </PageTransitionContext.Provider>
  );
}

