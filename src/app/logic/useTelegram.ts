'use client'

export function useTelegram() {
  // Добавляем приведение к (any), чтобы TS не ругался на отсутствие типов
  const tg = typeof window !== 'undefined' ? (window as any).Telegram?.WebApp : null;

  return {
    tg,
    user: tg?.initDataUnsafe?.user,
    ready: () => tg?.ready(),
    expand: () => tg?.expand(),
    MainButton: tg?.MainButton,
  };
}