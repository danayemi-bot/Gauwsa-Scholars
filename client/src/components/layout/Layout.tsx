import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [menuOpen]);

  useEffect(() => {
    // Intelligently neutralize and hide the Netlify floating badge injecting into the DOM
    const observer = new MutationObserver(() => {
      const netlifyBadges = document.querySelectorAll('iframe#netlify-badge, a[href*="netlify.com/wt-gh"]');
      netlifyBadges.forEach((el) => {
        const parent = el.parentElement;
        if (parent) {
          parent.style.display = 'none';
          parent.style.visibility = 'hidden';
          parent.style.opacity = '0';
          parent.style.pointerEvents = 'none';
        }
        (el as HTMLElement).style.display = 'none';
        (el as HTMLElement).style.visibility = 'hidden';
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar onMenuToggle={() => setMenuOpen((open: boolean) => !open)} menuOpen={menuOpen} />

      {menuOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-[40] bg-slate-900/30 backdrop-blur-[2px]"
        />
      )}

      <Sidebar isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <main className="flex-1 p-4 sm:p-8">
        <Outlet /> {/* The current page (Dashboard, Gallery, etc.) renders here */}
      </main>
    </div>
  );
}