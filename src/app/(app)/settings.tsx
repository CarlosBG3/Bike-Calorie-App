import { ScreenTemplate, TemplateRow, TemplateSection } from '@/components/screen-template';
import { ThemedText } from '@/components/themed-text';
import { RIDER } from '@/constants/rides';

export default function SettingsScreen() {
  return (
    <ScreenTemplate title="Settings" description="The rider profile behind the calorie estimates.">
      <TemplateSection title="Rider" description="Used to work out calories burned.">
        <TemplateRow label="Name" value={RIDER.name} />
        <TemplateRow label="Weight" value={`${RIDER.weightKg} kg`} />
        <TemplateRow label="Units" value="Kilometres" />
      </TemplateSection>

      <TemplateSection title="Goals" description="What the progress bars measure against.">
        <TemplateRow label="Daily calories" value={`${RIDER.dailyKcalGoal} kcal`} tone="good" />
        <TemplateRow label="Weekly distance" value={`${RIDER.weeklyKmGoal} km`} tone="good" />
      </TemplateSection>

      <TemplateSection title="About" description="App information.">
        <TemplateRow label="Version" value="1.0.0" />
        <TemplateRow label="Data storage" value="Demo data" />
      </TemplateSection>

      <TemplateSection title="Demo build" description="Nothing is saved yet.">
        <ThemedText type="small" themeColor="danger">
          Settings are read-only and every ride is hardcoded for this demo.
        </ThemedText>
      </TemplateSection>
    </ScreenTemplate>
  );
}
