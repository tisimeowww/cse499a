import React from 'react';
import {StyleSheet, View} from 'react-native';
import {AppButton, AppCard, AppScreen, AppText, LoadingState, Metric} from '@/components/common';
import {useDashboard} from '@/hooks/use-data';

export default function MapTab() {
  const query = useDashboard();

  if (!query.data) return <LoadingState />;

  const activeChildren = query.data.children.filter((child) => child.currentLocation).length;

  return (
    <AppScreen>
      <AppText variant="title">Children map</AppText>
      <AppCard>
        <View style={s.stack}>
          <AppText variant="heading">Web preview mode</AppText>
          <AppText muted>
            Live map rendering is available in the native app. This web view keeps the dashboard usable
            without loading native map code.
          </AppText>
          <View style={s.metrics}>
            <Metric label="Children with live location" value={activeChildren} />
            <Metric label="Tracked children" value={query.data.children.length} />
          </View>
          <AppButton title="Open the mobile app for maps" onPress={() => {}} />
        </View>
      </AppCard>
    </AppScreen>
  );
}

const s = StyleSheet.create({
  stack: {
    gap: 14,
  },
  metrics: {
    gap: 12,
  },
});
