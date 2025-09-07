import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // using expo vector icons

const NameCard = () => {
  return (
    <View style={styles.container}>
      {/* Profile Icon */}
      <Ionicons name="person-circle-outline" size={48} color="#2C2C28" />

      {/* Greeting Text */}
      <View style={styles.textContainer}>
        <Text style={styles.helloText}>Hello, </Text>
        <Text style={styles.nameText}>Klint!</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'start',
    padding: 16,
    borderRadius: 20,
    width: '95%',
    alignSelf: 'center',
  },
  textContainer: {
    flexDirection: 'row',
    marginLeft: 12,
  },
  helloText: {
    fontSize: 32,
    fontWeight: '300',
    color: '#2C2C28',
  },
  nameText: {
    fontSize: 32,
    fontWeight: '400',
    color: '#2C2C28',
  },
});

export default NameCard;
