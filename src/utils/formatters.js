// English to Bengali digit map
const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export const toBengaliDigits = (num) => {
  if (num === null || num === undefined) return '';
  return String(num).replace(/[0-9]/g, (w) => bnDigits[+w]);
};

export const formatCurrency = (amount, lang = 'bn') => {
  const numericAmount = Number(amount) || 0;
  const formatted = numericAmount.toLocaleString('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0
  });

  if (lang === 'bn') {
    return `৳ ${toBengaliDigits(formatted)}`;
  }
  return `৳ ${formatted}`;
};

export const formatNumber = (num, lang = 'bn') => {
  const numeric = Number(num) || 0;
  const formatted = numeric.toLocaleString('en-IN');
  return lang === 'bn' ? toBengaliDigits(formatted) : formatted;
};

export const formatDate = (dateString, lang = 'bn') => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;

  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();

  if (isToday) {
    const timeStr = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
    return lang === 'bn' ? `আজ, ${toBengaliDigits(timeStr)}` : `Today, ${timeStr}`;
  }

  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  const formatted = date.toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-US', options);
  return formatted;
};

export const formatTime = (date = new Date(), lang = 'bn') => {
  const timeStr = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
  return lang === 'bn' ? toBengaliDigits(timeStr) : timeStr;
};

export const isToday = (dateString) => {
  if (!dateString) return false;
  const date = new Date(dateString);
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};
