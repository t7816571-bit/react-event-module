export function getMonthCalendar(month: Date): Date[] {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstDayOfMonth = new Date(year, monthIndex, 1);
  const startDay = firstDayOfMonth.getDay();
  const startDate = new Date(year, monthIndex, 1 - startDay);
  const days: Date[] = [];
  for (let i = 0; i < 42; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    days.push(date);
  }
  return days;
}
export function getStartOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  d.setHours(0, 0, 0, 0);
  return d;
}
export function getWeekDates(date: Date): Date[] {
  const startOfWeek = getStartOfWeek(date);
  const week: Date[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    week.push(d);
  }
  return week;
}
export function isSameDay(a: Date, b: Date): boolean {
  return a.toDateString() === b.toDateString();
}
export function isToday(date: Date): boolean {
  const today = new Date();
  return isSameDay(date, today);
}

// export function getMonthCalendar(month: Date): Date[] {
//   const year = month.getFullYear();
//   const monthIndex = month.getMonth();

//   const firstDayOfMonth = new Date(year, monthIndex, 1);
//   const startDay = firstDayOfMonth.getDay(); // 0 = Sunday

//   const startDate = new Date(year, monthIndex, 1 - startDay);

//   const days: Date[] = [];

//   for (let i = 0; i < 42; i++) {
//     const date = new Date(startDate);
//     date.setDate(startDate.getDate() + i);
//     days.push(date);
//   }

//   return days;
// }
