import { ScreenTemplate, TemplateRow, TemplateSection } from '@/components/screen-template';
import { RIDER, TOTALS, WEEK_TOTALS, formatDuration, percent } from '@/constants/rides';

export default function StatsScreen() {
  const avgKcalPerRide = Math.round(TOTALS.kcal / TOTALS.rides);

  return (
    <ScreenTemplate title="Stats" description="Lifetime totals from every ride you have logged.">
      <TemplateSection title="All time" description="Headline numbers since day one.">
        <TemplateRow label="Rides" value={`${TOTALS.rides}`} />
        <TemplateRow label="Distance" value={`${TOTALS.km.toFixed(1)} km`} tone="good" />
        <TemplateRow label="Time on the bike" value={formatDuration(TOTALS.minutes)} />
        <TemplateRow label="Calories burned" value={`${TOTALS.kcal.toLocaleString()} kcal`} tone="good" />
      </TemplateSection>

      <TemplateSection title="Best day" description="Your biggest ride this season.">
        <TemplateRow label="Day" value={TOTALS.bestDay} />
        <TemplateRow label="Distance" value={`${TOTALS.bestDayKm.toFixed(1)} km`} tone="good" />
        <TemplateRow label="Calories" value={`${TOTALS.bestDayKcal} kcal`} tone="good" />
      </TemplateSection>

      <TemplateSection title="Calorie goal" description="Where the week stands.">
        <TemplateRow
          label="Weekly calories"
          value={`${percent(WEEK_TOTALS.kcal, RIDER.weeklyKcalGoal)}% of ${RIDER.weeklyKcalGoal} kcal`}
          tone="bad"
        />
        <TemplateRow label="Average per ride" value={`${avgKcalPerRide} kcal`} tone="good" />
        <TemplateRow label="Longest ride" value={`${TOTALS.longestRideKm.toFixed(1)} km`} tone="good" />
      </TemplateSection>
    </ScreenTemplate>
  );
}
