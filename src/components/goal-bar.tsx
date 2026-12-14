import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

type GoalBarProps = {
  /** Current value. */
  value: number;
  /** Target value. */
  goal: number;
  /** Green when on track, red when the goal needs attention. */
  tone?: 'good' | 'bad';
};

/** Thin progress bar used for calorie and distance goals. */
export function GoalBar({ value, goal, tone = 'good' }: GoalBarProps) {
  const theme = useTheme();
  const ratio = goal > 0 ? Math.min(Math.max(value / goal, 0), 1) : 0;

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: goal, now: value }}
      style={[styles.track, { backgroundColor: theme.backgroundSelected }]}>
      <View
        style={[
          styles.fill,
          { flex: ratio, backgroundColor: tone === 'bad' ? theme.danger : theme.primary },
        ]}
      />
      <View style={{ flex: 1 - ratio }} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    height: 10,
    borderRadius: 5,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 5,
  },
});
