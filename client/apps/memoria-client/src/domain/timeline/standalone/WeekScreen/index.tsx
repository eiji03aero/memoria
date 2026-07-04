import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { isSameDay, parseISO } from 'date-fns';
import { TightLayoutCard, Button, IconButton, LoadingBlock } from '@repo/design-system';
import { css } from '@/../styled-system/css';

import { useDateFormat } from '@/modules/hooks/useDateFormat';
import { TopicHeader } from '@/domain/common/standalone/TopicHeader';
import { TimelineUnit } from '@/domain/common/interfaces/api';
import { useTimelineUnits } from '@/domain/timeline/hooks/useTimelineUnits';
import { useWeekNavigation } from '@/domain/timeline/hooks/useWeekNavigation';
import { UserSpaceActivityCard } from '@/domain/timeline/standalone/TimelineScreen/components/UserSpaceActivityCard';
import { TimelinePostCard } from '@/domain/timeline/standalone/TimelineScreen/components/TimelinePostCard';

const getUnitDate = (unit: TimelineUnit): string | undefined => {
  return unit.data.created_at;
};

export const WeekScreen = () => {
  const { t } = useTranslation();
  const dfmt = useDateFormat();
  const { units, fetchNextPage, isFetching, hasNextPage } = useTimelineUnits();
  const {
    weekStart,
    weekEnd,
    days,
    isCurrentWeek,
    goToPreviousWeek,
    goToNextWeek,
    goToCurrentWeek,
  } = useWeekNavigation();

  return (
    <>
      <TopicHeader stickyTop label={t('w.week')} />

      <TightLayoutCard.Background>
        <div className={Styles.nav.box}>
          <IconButton iconName="chevron-left" onPress={goToPreviousWeek} />
          <div className={Styles.nav.range}>{dfmt.pf.weekRange(weekStart, weekEnd)}</div>
          <IconButton iconName="chevron-right" onPress={goToNextWeek} />
        </div>
        <div className={Styles.nav.todayBox}>
          <Button variant="secondary" onPress={goToCurrentWeek} isDisabled={isCurrentWeek}>
            {t('w.today')}
          </Button>
        </div>

        <div className={Styles.days}>
          {days.map(day => {
            const dayUnits = (units ?? []).filter(unit => {
              const dateStr = getUnitDate(unit);
              if (!dateStr) return false;
              return isSameDay(parseISO(dateStr), day);
            });
            const isToday = isSameDay(day, new Date());

            return (
              <div key={day.toISOString()} className={Styles.day.box}>
                <div className={Styles.day.header} data-today={isToday}>
                  <span className={Styles.day.label}>{dfmt.pf.dayLabel(day)}</span>
                  <span className={Styles.day.number}>{dfmt.pf.dayNumber(day)}</span>
                </div>

                {dayUnits.length === 0 && (
                  <div className={Styles.day.empty}>{t('s.no-entries-for-day')}</div>
                )}

                {dayUnits.map(unit => {
                  if (unit.type === 'user-space-activity') {
                    return <UserSpaceActivityCard key={unit.id} userSpaceActivity={unit.data} />;
                  }
                  if (unit.type === 'timeline-post') {
                    return <TimelinePostCard key={unit.id} timelinePost={unit.data} />;
                  }
                })}
              </div>
            );
          })}
        </div>

        {isFetching && <LoadingBlock />}
        {!isFetching && hasNextPage && (
          <div className={Styles.loadMoreBox}>
            <Button variant="primary" onPress={() => fetchNextPage()} width="100%">
              {t('w.load-more')}
            </Button>
          </div>
        )}
      </TightLayoutCard.Background>
    </>
  );
};

const Styles = {
  nav: {
    box: css({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '0.5rem',
      p: '0.5rem',
    }),
    range: css({
      fontSize: 'md',
      color: 'gray.800',
    }),
    todayBox: css({
      display: 'flex',
      justifyContent: 'center',
      pb: '0.5rem',
    }),
  },
  days: css({
    display: 'flex',
    flexDir: 'column',
    gap: '1rem',
  }),
  day: {
    box: css({
      display: 'flex',
      flexDir: 'column',
      gap: '0.25rem',
    }),
    header: css({
      display: 'flex',
      alignItems: 'baseline',
      gap: '0.5rem',
      px: '0.5rem',
      color: 'gray.800',
      '&[data-today=true]': {
        color: 'yellow.600',
      },
    }),
    label: css({
      fontSize: '0.75rem',
      textTransform: 'uppercase',
    }),
    number: css({
      fontSize: '1.25rem',
      fontWeight: 'bold',
    }),
    empty: css({
      fontSize: '0.75rem',
      color: 'gray.400',
      px: '0.5rem',
    }),
  },
  loadMoreBox: css({
    display: 'flex',
    m: '0.5rem',
  }),
};
