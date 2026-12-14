export function parseDate(date) {
  return new Date(`${date}T00:00:00`);
}

export function formatDate(date, locale = "es-ES") {
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parseDate(date));
}

export function isDateOverdue(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return parseDate(date) < today;
}
