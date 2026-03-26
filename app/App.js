import React from 'react';
import { View, StyleSheet } from 'react-native';

import TarjetaInfo from '../components/TarjetaInfo'; 

export default function App() {
  return (
    <View style={styles.container}>
      <TarjetaInfo />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#f2f2f2',
  },
});
