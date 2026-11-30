import React, { useEffect, useRef, useState } from 'react';
import { api } from '../services/api';
import { Send, AlertCircle, Loader2 } from 'lucide-react';

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  auth_date: number;
  hash: string;
}

interface TelegramLoginWidgetProps {
  onAuth: (user: TelegramUser) => void;
  botUsername?: string;
  className?: string;
}

export const TelegramLoginWidget: React.FC<TelegramLoginWidgetProps> = ({
  onAuth,
  botUsername: propBotUsername,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [botUsername, setBotUsername] = useState<string>(propBotUsername || 'XFAiAuthBot');
  const [loading, setLoading] = useState<boolean>(!propBotUsername);
  const [domainError, setDomainError] = useState<string | null>(null);

  // Fetch bot username from backend if not provided
  useEffect(() => {
    let isMounted = true;
    if (!propBotUsername) {
      api.get('/users/auth/telegram/config/')
        .then((res) => {
          if (isMounted && res.data?.bot_username) {
            setBotUsername(res.data.bot_username);
          }
        })
        .catch(() => {
          // Keep default 'XFAiAuthBot'
        })
        .finally(() => {
          if (isMounted) setLoading(false);
        });
    } else {
      setLoading(false);
    }
    return () => {
      isMounted = false;
    };
  }, [propBotUsername]);

  // Mount Telegram Script Widget
  useEffect(() => {
    if (loading || !botUsername || !containerRef.current) return;

    // Register unique global auth handler
    const callbackName = `telegramWidgetAuthCallback_${Math.random().toString(36).substring(2, 9)}`;
    (window as any)[callbackName] = (user: TelegramUser) => {
      onAuth(user);
    };

    // Clean container before injecting script
    const container = containerRef.current;
    container.innerHTML = '';

    const script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-widget.js?22';
    script.async = true;
    script.setAttribute('data-telegram-login', botUsername);
    script.setAttribute('data-size', 'large');
    script.setAttribute('data-radius', '14');
    script.setAttribute('data-request-access', 'write');
    script.setAttribute('data-userpic', 'false');
    script.setAttribute('data-onauth', `${callbackName}(user)`);

    script.onerror = () => {
      setDomainError("Telegram widget yuklanmadi. Internet aloqasini tekshiring.");
    };

    container.appendChild(script);

    return () => {
      delete (window as any)[callbackName];
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [botUsername, loading, onAuth]);

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {loading ? (
        <div className="flex items-center gap-2 py-3 px-5 text-xs text-[#9ca3af] font-mono bg-[#0d0f15] rounded-xl border border-white/10">
          <Loader2 className="h-4 w-4 animate-spin text-[#24A1DE]" />
          <span>Telegram ulanmoqda...</span>
        </div>
      ) : (
        <div className="w-full flex flex-col items-center">
          {/* Telegram Widget Render Target */}
          <div
            ref={containerRef}
            className="flex justify-center items-center min-h-[46px] overflow-hidden rounded-2xl transition hover:scale-[1.02]"
          />

          {domainError && (
            <div className="mt-2 flex items-center gap-2 text-[11px] text-amber-400 font-sans">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{domainError}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
