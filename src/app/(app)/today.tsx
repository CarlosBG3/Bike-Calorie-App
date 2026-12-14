import { ScreenTemplate, TemplateRow, TemplateSection } from '@/components/screen-template';
import { RECENT_RIDES, TODAY_RIDE, WEEK_TOTALS, formatDuration } from '@/constants/rides';

export default function LogScreen() {
  return (
    <ScreenTemplate title="Log" description="Every ride on the bike, with the calories it burned.">
      <TemplateSection title="Today's ride" description="Logged from the road bike.">
        <TemplateRow label="Type" value={TODAY_RIDE.type} />
        <TemplateRow label="Distance" value={`${TODAY_RIDE.km.toFixed(1)} km`} tone="good" />
        <TemplateRow label="Duration" value={`${TODAY_RIDE.minutes} min`} />
        <TemplateRow label="Calories" value={`${TODAY_RIDE.kcal} kcal`} tone="good" />
      </TemplateSection>

      <TemplateSection title="This week" description="Totals across all rides this week.">
        <TemplateRow label="Rides" value={`${WEEK_TOTALS.rides}`} />
        <TemplateRow label="Distance" value={`${WEEK_TOTALS.km.toFixed(1)} km`} tone="good" />
        <TemplateRow label="Time" value={formatDuration(WEEK_TOTALS.minutes)} />
        <TemplateRow label="Calories" value={`${WEEK_TOTALS.kcal} kcal`} tone="good" />
      </TemplateSection>

      <TemplateSection title="Recent rides" description="Newest first.">
        {RECENT_RIDES.map((ride) => (
          <TemplateRow
            key={ride.id}
            label={`${ride.day} · ${ride.type}`}
            value={`${ride.km.toFixed(1)} km · ${ride.kcal} kcal`}
          />
        ))}
      </TemplateSection>

      <TemplateSection title="Add a ride" description="Manual entry is not wired up yet.">
        <TemplateRow label="Manual entry" value="Coming later" tone="bad" />
      </TemplateSection>
    </ScreenTemplate>
  );
}
