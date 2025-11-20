import dayjs from 'dayjs';

export function formatDate(date: any, format: string): string {
  if (date == null) {
    return 'Invalid date';
  }
  return dayjs(date).format(format);
}
