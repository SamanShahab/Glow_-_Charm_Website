import { useEffect, useRef } from 'react';
import { authAPI } from '../utils/api';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID ||
  '637725742084-mc13jbs2pjomdod69ahkdlcte0b1ikm1.apps.googleusercontent.com';

export default function GoogleSignInButton({ onSuccess, onError, label = 'continue_with' }) {
  const buttonRef = useRef(null);

  useEffect(() => {
    const scriptId = 'google-identity-script';
    let script = document.getElementById(scriptId);
    const shouldRemoveScript = !script;

    const handleGoogleResponse = async (response) => {
      console.log('Google credential response:', response);
      if (!response?.credential) {
        onError?.('Google sign-in failed: missing credential.');
        return;
      }

      try {
        const result = await authAPI.googleLogin(response.credential);
        console.log('Google auth API result:', result);
        if (result.data.success) {
          onSuccess(result.data.data);
        } else {
          onError?.(result.data.message || 'Google authentication failed.');
        }
      } catch (err) {
        console.error('Google auth API error:', err);
        const message = err?.response?.data?.message || err.message || 'Google authentication failed.';
        onError?.(`Google authentication failed: ${message}`);
      }
    };

    const initializeButton = () => {
      if (!window.google?.accounts?.id || !buttonRef.current) return;

      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleResponse,
      });

      window.google.accounts.id.renderButton(buttonRef.current, {
        theme: 'outline',
        size: 'large',
        width: '100%',
        shape: 'pill',
        text: label,
      });
      window.google.accounts.id.prompt();
    };

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
      script.onload = initializeButton;
      script.onerror = () => onError?.('Failed to load Google sign-in script.');
    } else {
      if (window.google?.accounts?.id) {
        initializeButton();
      } else {
        const timeoutId = setTimeout(() => {
          if (window.google?.accounts?.id) {
            initializeButton();
          } else {
            onError?.('Google sign-in is not available. Please refresh the page.');
          }
        }, 500);

        return () => clearTimeout(timeoutId);
      }
    }

    return () => {
      if (shouldRemoveScript && script && script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [label, onError, onSuccess]);

  return <div id="google-button" ref={buttonRef} />;
}
