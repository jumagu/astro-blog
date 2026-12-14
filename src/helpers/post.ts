export const formatPostDate = (date: string | number | Date) => {
  return Intl.DateTimeFormat('en-EN', {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
    timeZone: 'UTC',
  }).format(new Date(date));
};
