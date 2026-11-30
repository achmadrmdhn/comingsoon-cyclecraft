// Target rilis resmi: 16 Desember 2026 pukul 20:00 WIB (UTC+7)
export const LAUNCH_DATE =
  import.meta.env.VITE_LAUNCH_DATE || '2026-12-16T20:00:00+07:00';

export const TARGET_LAUNCH_TIMESTAMP = new Date(LAUNCH_DATE).getTime();
