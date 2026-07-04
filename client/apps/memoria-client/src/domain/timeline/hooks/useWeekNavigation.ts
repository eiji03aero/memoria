import React from 'react';
import {
  startOfWeek,
  endOfWeek,
  addWeeks,
  subWeeks,
  eachDayOfInterval,
  isSameWeek,
} from 'date-fns';

const WEEK_OPTIONS = { weekStartsOn: 1 as const }; // Monday

export const useWeekNavigation = (initialDate?: Date) => {
  const [weekStart, setWeekStart] = React.useState(() =>
    startOfWeek(initialDate ?? new Date(), WEEK_OPTIONS),
  );

  const goToPreviousWeek = React.useCallback(() => {
    setWeekStart((prev) => subWeeks(prev, 1));
  }, []);

  const goToNextWeek = React.useCallback(() => {
    setWeekStart((prev) => addWeeks(prev, 1));
  }, []);

  const goToCurrentWeek = React.useCallback(() => {
    setWeekStart(startOfWeek(new Date(), WEEK_OPTIONS));
  }, []);

  const weekEnd = React.useMemo(
    () => endOfWeek(weekStart, WEEK_OPTIONS),
    [weekStart],
  );

  const days = React.useMemo(
    () => eachDayOfInterval({ start: weekStart, end: weekEnd }),
    [weekStart, weekEnd],
  );

  const isCurrentWeek = React.useMemo(
    () => isSameWeek(weekStart, new Date(), WEEK_OPTIONS),
    [weekStart],
  );

  return {
    weekStart,
    weekEnd,
    days,
    isCurrentWeek,
    goToPreviousWeek,
    goToNextWeek,
    goToCurrentWeek,
  };
};
