import * as React from 'react';
import { parseISO, format } from 'date-fns';

export const useDateFormat = () => {
  const pf = React.useMemo(
    () => ({
      fullDateDOW: (str: string) => {
        return format(parseISO(str), 'yyyy-MM-dd HH:mm:ss (eee)');
      },
      weekRange: (start: Date, end: Date) =>
        `${format(start, 'MMM d')} – ${format(end, 'MMM d, yyyy')}`,
      dayLabel: (date: Date) => format(date, 'eee'),
      dayNumber: (date: Date) => format(date, 'd'),
      timeOfDay: (str: string) => format(parseISO(str), 'HH:mm'),
    }),
    [],
  );

  return React.useMemo(() => ({ pf }), [pf]);
};
