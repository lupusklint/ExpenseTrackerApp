import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

const FinanceOverview = () => {
  const [activePeriod, setActivePeriod] = useState('Weekly'); // track active button

  // Sample data
  const incomeData = [200, 350, 400, 300, 500, 450, 600, 550, 700, 650];
  const expenseData = [150, 100, 250, 350, 480, 500, 650, 600, 720, 680];
  const labels = ['1','2','3','4','5','6','7','8','9','10'];

  const maxIncome = Math.max(...incomeData);
  const maxIndex = incomeData.indexOf(maxIncome);

  const totalIncome = incomeData.reduce((sum, val) => sum + val, 0);
  const totalExpense = expenseData.reduce((sum, val) => sum + val, 0);
  const netBalance = (totalIncome - totalExpense).toFixed(2);
  const isPositive = parseFloat(netBalance) >= 0;

  const percentageDiff = (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(2);
  const percentageText = (isPositive ? '+' : '') + percentageDiff + '%';

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <Text style={styles.title}>Finance Overview</Text>

        <View style={styles.balanceRow}>
          <Text style={styles.balance}>${netBalance}</Text>
          <Text style={[styles.percentage, { color: isPositive ? '#E6FF55' : 'red' }]}>
            ({percentageText})
          </Text>
          <View
            style={[
              styles.triangle,
              isPositive ? styles.triangleUp : styles.triangleDown,
              { marginLeft: 6 },
            ]}
          />
        </View>

        <LineChart
          data={{
            labels,
            datasets: [
              { data: incomeData, color: (opacity=1) => `rgba(230,255,85,${opacity})`, strokeWidth: 3 },
              { data: expenseData, color: (opacity=1) => `rgba(244,67,54,${opacity})`, strokeWidth: 3 },
            ],
            legend: ['Income', 'Expense'],
          }}
          width={screenWidth * 0.85}
          height={220}
          yAxisLabel="$"
          chartConfig={{
            backgroundGradientFrom: '#2C2C28',
            backgroundGradientTo: '#4A4A45',
            decimalPlaces: 0,
            color: (opacity=1) => `rgba(255,255,255,${opacity})`,
            labelColor: (opacity=1) => `rgba(255,255,255,${opacity})`,
          }}
          bezier
          withDots={false}
          renderDotContent={({ x, y, index }) => {
            if (index === maxIndex) {
              return (
                <View
                  key={index}
                  style={{
                    position: 'absolute',
                    top: y - 6,
                    left: x - 6,
                    width: 12,
                    height: 12,
                    borderRadius: 6,
                    backgroundColor: '#FFD700',
                    borderWidth: 2,
                    borderColor: '#fff',
                  }}
                />
              );
            }
            return null;
          }}
          style={{ marginTop: 12, borderRadius: 20 }}
        />
      </View>

      {/* Button Row */}
      <View style={styles.buttonRow}>
        {['Weekly', 'Monthly', 'Yearly'].map((item) => {
          const isActive = activePeriod === item;
          return (
            <TouchableOpacity
              key={item}
              onPress={() => setActivePeriod(item)}
              style={[
                styles.button,
                isActive ? styles.buttonActive : styles.buttonInactive,
              ]}
            >
              <Text style={[styles.buttonText, isActive ? styles.textActive : styles.textInactive]}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
  },
  container: {
    width: '95%',
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#2C2C28',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    alignSelf: 'flex-start',
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginTop: 4,
    marginBottom: 8,
  },
  balance: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  percentage: {
    fontSize: 14,
    marginLeft: 6,
  },
  triangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
  },
  triangleUp: {
    borderBottomWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#E6FF55',
  },
  triangleDown: {
    borderTopWidth: 10,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: 'red',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginTop: 16,
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    marginHorizontal: 6,
    borderRadius: 20,
    alignItems: 'center',
  },
  buttonActive: {
    backgroundColor: '#3D3D39',
  },
  buttonInactive: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#3D3D39',
  },
  buttonText: {
    fontWeight: 'bold',
  },
  textActive: {
    color: '#FFFFFF',
  },
  textInactive: {
    color: '#3D3D39',
  },
});

export default FinanceOverview;
