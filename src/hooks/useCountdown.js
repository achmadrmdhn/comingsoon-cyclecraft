import { useEffect, useState } from 'react';

/**
 * Menghitung sisa waktu menuju targetTimestamp.
 * Mengembalikan objek berisi hari, jam, menit, detik, dan status selesai.
 */
export function calculateTimeLeft(targetTimestamp) {
  const diff = Math.max(0, targetTimestamp - Date.now());

  if (diff === 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isFinished: true,
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days,
    hours,
    minutes,
    seconds,
    isFinished: false,
  };
}

export function useCountdown(targetTimestamp) {
  const [timeLeft, setTimeLeft] = useState(() =>
    calculateTimeLeft(targetTimestamp)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetTimestamp));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetTimestamp]);

  return timeLeft;
}
