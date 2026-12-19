const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/**
 * Calculates inclusive month count between start and end (or current date).
 * Matches LinkedIn's inclusive duration calculation (e.g. Jun 2025 – Dec 2026 = 19 mos / 1 yr 7 mos).
 */
export function getInclusiveMonths(start, end = null, now = new Date()) {
  const endYear = end ? end.year : now.getFullYear();
  const endMonth = end ? end.month : now.getMonth() + 1; // 1-12
  const diff = (endYear - start.year) * 12 + (endMonth - start.month) + 1;
  return Math.max(1, diff);
}

/**
 * Formats total months into a concise LinkedIn-style string (e.g. "4 yrs 10 mos", "1 yr 7 mos", "6 mos").
 */
export function formatDuration(totalMonths) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const yrPart = years > 0 ? `${years} ${years === 1 ? "yr" : "yrs"}` : "";
  const moPart = months > 0 ? `${months} ${months === 1 ? "mo" : "mos"}` : "";

  return [yrPart, moPart].filter(Boolean).join(" ") || "0 mos";
}

/**
 * Formats a short numeric label for compact metric cards (e.g. "4.8+ yrs").
 */
export function formatYearsDecimal(totalMonths) {
  const yrs = (totalMonths / 12).toFixed(1);
  return `${yrs}+`;
}

/**
 * Formats a date range string (e.g. "Jun 2025 – Present").
 */
export function formatPeriodRange(start, end = null) {
  const startStr = `${MONTH_NAMES[start.month - 1]} ${start.year}`;
  const endStr = end ? `${MONTH_NAMES[end.month - 1]} ${end.year}` : "Present";
  return `${startStr} – ${endStr}`;
}

/**
 * Sums total active work experience across journey entries that count toward experience
 * (excludes career breaks & education).
 */
export function getTotalExperienceMonths(entries, now = new Date()) {
  return entries.reduce((sum, entry) => {
    if (!entry.countsTowardExperience || !entry.start) return sum;
    return sum + getInclusiveMonths(entry.start, entry.end || null, now);
  }, 0);
}
