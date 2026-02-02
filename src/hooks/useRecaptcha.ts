import { useEffect } from 'react';

export function useRecaptcha() {
  useEffect(() => {
    // Load reCAPTCHA script
    const script = document.createElement('script');
    script.src = 'https://www.google.com/recaptcha/api.js';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const executeRecaptcha = async (action: string = 'submit'): Promise<string | null> => {
    try {
      if (!(window as any).grecaptcha) {
        console.warn('reCAPTCHA script not loaded, proceeding without verification');
        return 'bypass'; // Return bypass token to allow form submission
      }

      const token = await (window as any).grecaptcha.execute(
        process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
        { action }
      );

      return token;
    } catch (error) {
      console.warn('reCAPTCHA execution failed, proceeding without verification:', error);
      return 'bypass'; // Return bypass token to allow form submission
    }
  };

  return { executeRecaptcha };
}
