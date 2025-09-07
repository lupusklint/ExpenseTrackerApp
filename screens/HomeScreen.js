import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import FinanceOverview from '../components/FinanceOverview';
import BottomNav from '../components/BottomNav';
import TopCategories from '../components/TopCategories';
import NameCard from '../components/NameCard';

const HomeScreen = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
            <NameCard />
            <FinanceOverview />
            <TopCategories />
        </ScrollView>
        <BottomNav />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F3E6',
  },
  scrollContent: {
    paddingBottom: 100, // still keep space for bottom nav
    alignItems: 'center',
  },
});

export default HomeScreen;
