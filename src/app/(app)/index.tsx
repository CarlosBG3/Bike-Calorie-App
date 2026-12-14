import { router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { GoalBar } from '@/components/goal-bar';
import { ScreenTemplate, TemplateRow, TemplateSection } from '@/components/screen-template';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import {
  RIDER,
  TODAY_RIDE,
  kcalRemaining,
  percent,
} from '@/constants/rides';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function RideScreen() {
  const theme = useTheme();

  return (
    <ScreenTemplate
      title="Ride"
      description={`Welcome back, ${RIDER.name}. Here is today's burn.`}>
      <ThemedView type="primary" style={styles.hero}>
        <ThemedText type="smallBold" themeColor="onPrimary" style={styles.heroLabel}>
          Calories burned today
        </ThemedText>
        <ThemedText type="title" themeColor="onPrimary">
          {TODAY_RIDE.kcal}
        </ThemedText>
        <ThemedText type="small" themeColor="onPrimary">
          kcal · {TODAY_RIDE.km.toFixed(1)} km · {TODAY_RIDE.minutes} min
        </ThemedText>
      </ThemedView>

      <TemplateSection
        title="Daily goal"
        description={`${percent(TODAY_RIDE.kcal, RIDER.dailyKcalGoal)}% of ${RIDER.dailyKcalGoal} kcal`}>
        <GoalBar value={TODAY_RIDE.kcal} goal={RIDER.dailyKcalGoal} />
        <TemplateRow label="Burned" value={`${TODAY_RIDE.kcal} kcal`} tone="good" />
        <TemplateRow label="Remaining" value={`${kcalRemaining} kcal`} tone="bad" />
      </TemplateSection>

      <TemplateSection title="Today's ride" description="Straight from the bike computer.">
        <TemplateRow label="Type" value={TODAY_RIDE.type} />
        <TemplateRow label="Distance" value={`${TODAY_RIDE.km.toFixed(1)} km`} tone="good" />
        <TemplateRow label="Moving time" value={`${TODAY_RIDE.minutes} min`} />
        <TemplateRow label="Average speed" value={`${TODAY_RIDE.avgSpeedKmh} km/h`} />
        <TemplateRow label="Elevation" value={`${TODAY_RIDE.elevationM} m`} />
      </TemplateSection>

      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/today')}
        style={({ pressed }) => [
          styles.cta,
          { backgroundColor: theme.primary },
          pressed && styles.pressed,
        ]}>
        <ThemedText type="smallBold" themeColor="onPrimary">
          Open ride log
        </ThemedText>
      </Pressable>
    </ScreenTemplate>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderRadius: Spacing.three,
    padding: Spacing.four,
    gap: Spacing.one,
  },
  heroLabel: {
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  cta: {
    alignItems: 'center',
    borderRadius: Spacing.three,
    paddingVertical: Spacing.three,
    marginTop: Spacing.three,
  },
  pressed: {
    opacity: 0.7,
  },
});
