// Batumi is UTC+4, no DST
const BATUMI_OFFSET_HOURS = 4;
const OPEN_HOUR  = 10;
const CLOSE_HOUR = 19;

export function isWorkingHours() {
  const nowUtc = new Date();
  const batumiHour    = (nowUtc.getUTCHours() + BATUMI_OFFSET_HOURS) % 24;
  const batumiDayUtc  = new Date(nowUtc.getTime() + BATUMI_OFFSET_HOURS * 3600 * 1000);
  const dayOfWeek     = batumiDayUtc.getUTCDay(); // 0=Sun, 1=Mon … 6=Sat

  const isWeekday = dayOfWeek >= 1 && dayOfWeek <= 5;
  const isOpenHour = batumiHour >= OPEN_HOUR && batumiHour < CLOSE_HOUR;

  return isWeekday && isOpenHour;
}

export function workingHoursMessage() {
  return 'ორშაბათი–პარასკევი 10:00–19:00 (ბათუმის დრო)';
}
