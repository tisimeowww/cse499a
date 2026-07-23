import React from 'react';
import {View} from 'react-native';

export default function MapView(props: React.ComponentProps<typeof View>) {
  return <View {...props} />;
}

export const Marker = () => null;
export const Circle = () => null;
