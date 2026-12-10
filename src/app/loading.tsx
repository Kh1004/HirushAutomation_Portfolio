import React from 'react';
import LoaderScreen from '@/components/LoaderScreen';

/* shown while moving to a page that is still loading */
export default function Loading() {
  return (
    <div role="status" className="fixed inset-0 z-[90]">
      <LoaderScreen />
    </div>
  );
}
