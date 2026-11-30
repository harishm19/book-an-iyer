export function bi(language, value) {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return language === 'ta' ? value.ta : value.en;
}

export function choiceLabel(list, stored, language) {
  const found = list.find((item) => item.en === stored || item.ta === stored);
  return found ? bi(language, found) : stored;
}

export function money(amount) {
  return `₹${new Intl.NumberFormat('en-IN').format(amount)}`;
}

export function todayIso() {
  return isoDate(new Date());
}

export function isoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function upcomingDates(count = 21) {
  const start = new Date();
  start.setDate(start.getDate() + 1);
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return isoDate(date);
  });
}

export function formatDate(iso, language) {
  const [year, month, day] = iso.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString(language === 'ta' ? 'ta-IN' : 'en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}
