import { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 220);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Voltar ao topo"
      className="fixed bottom-5 right-4 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F6C324] text-white shadow-md transition-transform duration-150 hover:scale-105 hover:bg-[#E5B218] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2 sm:bottom-6 sm:right-5 sm:h-12 sm:w-12 cursor-pointer"
    >
      <ChevronUp className="h-6 w-6 stroke-[2.5]" aria-hidden="true" />
    </button>
  );
}
