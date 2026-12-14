import type { ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ScreenTemplateProps = {
  /** Page title. Every tab screen passes its own tab name. */
  title: string;
  /** Optional supporting copy shown under the title. */
  description?: string;
  /** Page sections, usually built with `TemplateSection`. */
  children?: ReactNode;
};

/**
 * Shared scaffold for the tab screens in `src/app/(app)`.
 *
 * Gives every page a default title that matches its tab name plus a
 * centered, scrollable content area that behaves the same on iOS,
 * Android and web.
 */
export function ScreenTemplate({ title, description, children }: ScreenTemplateProps) {
  const safeAreaInsets = useSafeAreaInsets();
  const theme = useTheme();

  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <ThemedView style={styles.container}>
        <ThemedView style={styles.header}>
          <ThemedText type="subtitle">{title}</ThemedText>
          {description ? (
            <ThemedText themeColor="textSecondary" style={styles.description}>
              {description}
            </ThemedText>
          ) : null}
        </ThemedView>

        <ThemedView style={styles.sections}>
          {children ?? (
            <TemplateSection
              title="Coming soon"
              description={`Content for the ${title} tab goes here.`}
            />
          )}
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

type TemplateSectionProps = {
  /** Card heading. */
  title?: string;
  /** Optional copy shown under the heading. */
  description?: string;
  /** Section body. */
  children?: ReactNode;
};

/** A titled card used to group content on a template page. */
export function TemplateSection({ title, description, children }: TemplateSectionProps) {
  return (
    <ThemedView type="backgroundElement" style={styles.section}>
      {title ? <ThemedText type="smallBold">{title}</ThemedText> : null}
      {description ? (
        <ThemedText type="small" themeColor="textSecondary">
          {description}
        </ThemedText>
      ) : null}
      {children}
    </ThemedView>
  );
}

type TemplateRowProps = {
  /** Row label on the left. */
  label: string;
  /** Row value on the right. */
  value?: string;
  /** Colors the value: green for progress, red for anything to watch. */
  tone?: 'default' | 'good' | 'bad';
};

/** A label/value row used for ride data on each screen. */
export function TemplateRow({ label, value = 'Not set', tone = 'default' }: TemplateRowProps) {
  return (
    <View style={styles.row}>
      <ThemedText type="small">{label}</ThemedText>
      <ThemedText
        type="small"
        themeColor={tone === 'good' ? 'primary' : tone === 'bad' ? 'danger' : 'textSecondary'}>
        {value}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    maxWidth: MaxContentWidth,
    flex: 1,
    alignSelf: 'stretch',
  },
  header: {
    gap: Spacing.one,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.four,
    paddingBottom: Spacing.three,
  },
  description: {
    textAlign: 'left',
  },
  sections: {
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.four,
  },
  section: {
    gap: Spacing.two,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.half,
  },
});
