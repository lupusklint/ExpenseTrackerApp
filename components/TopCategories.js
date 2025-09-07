import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;
const containerWidth = screenWidth * 0.95; // same as FinanceOverview.js

const TopCategories = () => {
  const categories = ['Food', 'Transport', 'Entertainment'];
  const values = [450, 300, 200];

  const maxValue = Math.max(...values);

  return (
    <View style={[styles.container,]}>
      <Text style={styles.title}>Top Categories</Text>

      {categories.map((category, index) => {
        const barWidth = (values[index] / maxValue) * (containerWidth * 0.65);

        return (
          <View key={category} style={styles.row}>
            <Text style={styles.label} numberOfLines={1} ellipsizeMode="tail">
              {category}
            </Text>
            <View style={styles.barBackground}>
              <View
                style={[
                  styles.bar,
                  { width: barWidth, backgroundColor: '#383838ff' },
                ]}
              />
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '92%',
    backgroundColor: '#E6FF55',
    borderRadius: 20,
    padding: 16,
    marginVertical: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C2C28',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  label: {
    width: 90,
    fontSize: 14,
    fontWeight: '300',
    color: '#2C2C28',
    flexShrink: 1,
  },
  barBackground: {
    flex: 1,
    height: 12,
    backgroundColor: '#D6F0F2',
    borderRadius: 6,
    overflow: 'hidden',
    marginHorizontal: 8,
  },
  bar: {
    height: '100%',
    borderRadius: 6,
  },
});

export default TopCategories;
