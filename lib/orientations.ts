import { orientations } from '../content/volunteer.ts';

export function upcomingOrientations(now: Date, timeZone: string, schedule = orientations) {
  const local = new Intl.DateTimeFormat('en-US', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const part = (type: string) => local.find(item => item.type === type)!.value;
  const today = `${part('year')}-${part('month')}-${part('day')}`;
  return schedule.filter(orientation => orientation.date >= today);
}

const orientationFormat = new Intl.DateTimeFormat('en-US', {
  weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});

export function orientationDate(date: string) {
  return orientationFormat.format(new Date(`${date}T12:00:00Z`));
}
