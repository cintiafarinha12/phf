
import { useState, useEffect } from 'react';

const STORAGE_KEY = 'ph_cookie_consent';
const EVENT_NAME = 'ph_cookie_consent_updated';

export const useCookieConsent = () => {
  const [consent, setConsent] = useState<boolean | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      if (typeof window !== 'undefined') {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored === 'true') {
          setConsent(true);
          setIsVisible(false);
        } else if (stored === 'false') {
          setConsent(false);
          setIsVisible(false);
        } else {
          setConsent(null);
          setIsVisible(true);
        }
      }
    };

    checkConsent();

    // Ouvir atualizações de outras instâncias do hook na mesma aba
    const handleUpdate = () => checkConsent();
    window.addEventListener(EVENT_NAME, handleUpdate);
    
    // Ouvir atualizações de outras abas
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEY) handleUpdate();
    });

    return () => {
      window.removeEventListener(EVENT_NAME, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const notifyChange = () => {
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
  };

  const acceptCookies = () => {
    setConsent(true);
    setIsVisible(false);
    localStorage.setItem(STORAGE_KEY, 'true');
    notifyChange();
  };

  const declineCookies = () => {
    setConsent(false);
    setIsVisible(false);
    localStorage.setItem(STORAGE_KEY, 'false');
    notifyChange();
  };

  return {
    consent,
    isVisible,
    acceptCookies,
    declineCookies
  };
};
