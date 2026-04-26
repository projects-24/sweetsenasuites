'use client';
import { useEffect } from 'react';

/**
 * AOSInit — loads AOS via CDN script tags and initialises it.
 * Place once in the root layout. Components add data-aos="..." attributes.
 */
export default function AOSInit() {
  useEffect(() => {
    // Inject AOS CSS
    if (!document.getElementById('aos-css')) {
      const link = document.createElement('link');
      link.id = 'aos-css';
      link.rel = 'stylesheet';
      link.href = 'https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css';
      document.head.appendChild(link);
    }

    // Inject AOS JS then init
    if (window.AOS) {
      window.AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 60 });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js';
    script.onload = () => {
      window.AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 60,
      });
    };
    document.head.appendChild(script);
  }, []);

  return null;
}
