/**
 * Thème saisonnier de Noël : actif du 25 novembre au 7 décembre inclus,
 * en heure de Paris (le navigateur de l'utilisateur peut être ailleurs).
 */

const CHRISTMAS_START = { month: 11, day: 25 };
const CHRISTMAS_END = { month: 12, day: 7 };

function parisMonthDay(date: Date): { month: number; day: number } {
  const parts = new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(date);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return { month: get('month'), day: get('day') };
}

export function isChristmasPeriod(date: Date = new Date()): boolean {
  const { month, day } = parisMonthDay(date);
  const key = month * 100 + day;
  return (
    key >= CHRISTMAS_START.month * 100 + CHRISTMAS_START.day &&
    key <= CHRISTMAS_END.month * 100 + CHRISTMAS_END.day
  );
}
