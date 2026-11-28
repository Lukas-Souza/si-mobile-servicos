export function getDaysFromToday(dateValue: string): number | null {
  const normalizedDate = dateValue.trim().toLocaleLowerCase();
  if (normalizedDate === "hoje") return 0;
  if (normalizedDate === "ontem") return 1;

  const brazilianDate = normalizedDate.match(
    /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/,
  );
  const isoDate = normalizedDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const year = brazilianDate
    ? Number(brazilianDate[3])
    : isoDate
      ? Number(isoDate[1])
      : Number.NaN;
  const month = brazilianDate
    ? Number(brazilianDate[2])
    : isoDate
      ? Number(isoDate[2])
      : Number.NaN;
  const day = brazilianDate
    ? Number(brazilianDate[1])
    : isoDate
      ? Number(isoDate[3])
      : Number.NaN;

  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day)
  ) {
    return null;
  }

  const dateTimestamp = Date.UTC(year, month - 1, day);
  const parsedDate = new Date(dateTimestamp);
  if (
    parsedDate.getUTCFullYear() !== year ||
    parsedDate.getUTCMonth() !== month - 1 ||
    parsedDate.getUTCDate() !== day
  ) {
    return null;
  }

  const now = new Date();
  const todayTimestamp = Date.UTC(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  );
  return Math.floor(Math.abs(dateTimestamp - todayTimestamp) / 86_400_000);
}
