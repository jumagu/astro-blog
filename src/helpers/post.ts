export const formatPostDate = (date: string) => {
  return Intl.DateTimeFormat('en-EN', {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
  }).format(new Date(date));
};
