import { GoalBar } from '@/components/goal-bar';
import { ScreenTemplate, TemplateRow, TemplateSection } from '@/components/screen-template';
import { RIDER, WEEK, WEEK_TOTALS, formatDuration, percent } from '@/constants/rides';

/** Days at or above this distance count as "on goal" and show up green. */
const DAILY_KM_TARGET = 10;

export default function WeekScreen() {
  return (
    <ScreenTemplate title="Week" description="A week at a glance: distance, time and calories.">
      <TemplateSection title="This week" description="Totals for the current week.">
        <TemplateRow label="Rides" value={`${WEEK_TOTALS.rides}`} />
        <TemplateRow label="Distance" value={`${WEEK_TOTALS.km.toFixed(1)} km`} tone="good" />
        <TemplateRow label="Time" value={formatDuration(WEEK_TOTALS.minutes)} />
        <TemplateRow label="Calories" value={`${WEEK_TOTALS.kcal} kcal`} tone="good" />
        <TemplateRow label="Average per day" value={`${WEEK_TOTALS.dailyAverageKm} km`} />
      </TemplateSection>

      <TemplateSection
        title="Weekly goal"
        description={`${percent(WEEK_TOTALS.km, RIDER.weeklyKmGoal)}% of ${RIDER.weeklyKmGoal} km`}>
        <GoalBar value={WEEK_TOTALS.km} goal={RIDER.weeklyKmGoal} />
        <TemplateRow label="Covered" value={`${WEEK_TOTALS.km.toFixed(1)} km`} tone="good" />
        <TemplateRow
          label="Left"
          value={`${(RIDER.weeklyKmGoal - WEEK_TOTALS.km).toFixed(1)} km`}
          tone="bad"
        />
      </TemplateSection>

      <TemplateSection title="Daily breakdown" description="Green days hit 10 km, red days did not.">
        {WEEK.map((day) => (
          <TemplateRow
            key={day.day}
            label={day.day}
            value={
              day.rides === 0
                ? 'Rest day'
                : `${day.km.toFixed(1)} km · ${day.kcal} kcal`
            }
            tone={day.km >= DAILY_KM_TARGET ? 'good' : 'bad'}
          />
        ))}
      </TemplateSection>
    </ScreenTemplate>
  );
}
