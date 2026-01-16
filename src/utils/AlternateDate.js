import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

import { ms,  } from 'react-native-size-matters';

import { H2 } from '../common/TestTag';
import { fs } from '../common/fontSize';
import { formatDate } from './dateCalculationFunction';
import { Colors } from '../common/color';

const AlternateDate = ({ title = 'Alternative Lucky Dates', luckyDates }) => {
  const generateAlternativeDates = () => {
    const alternatives = [];
    const today = new Date();

    // Generate dates for next 30 days based on lucky numbers
    for (let i = 1; i <= 30; i++) {
      const futureDate = new Date(today);
      futureDate.setDate(today.getDate() + i);
      const day = futureDate.getDate();
      const singleDigit =
        day > 9
          ? day
              .toString()
              .split('')
              .reduce((sum, digit) => sum + parseInt(digit), 0)
          : day;

      if (luckyDates.includes(singleDigit) && alternatives.length < 6) {
        alternatives.push({
          date: futureDate.toISOString().split('T')[0],
          day: day,
          singleDigit: singleDigit,
          compatibility: luckyDates.includes(singleDigit)
            ? 'Excellent'
            : 'Good',
        });
      }
    }

    return alternatives;
  };

  const alternativeDates = generateAlternativeDates();
  return (
    <>
      {alternativeDates.length > 0 && (
        <View style={[styles.sectionCard]}>
          <H2 text={title} style={styles.leftText} />

          <View style={styles.flexWrap}>
            {alternativeDates.map((alt, index) => (
              <View key={index} style={styles.altCard}>
                <Text style={styles.altDate}>{formatDate(alt.date)}</Text>
                <Text style={styles.altDetail}>
                  Day: {alt.day} → Single Digit: {alt.singleDigit}
                </Text>
                <View style={styles.altBadge}>
                  <Text style={styles.altBadgeText}>{alt.compatibility}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.blueInfoBox}>
            <Text style={styles.blueInfoTitle}>Why these dates are lucky:</Text>
            <Text style={styles.blueInfoText}>
              These alternative dates have single digits (
              {luckyDates.join(', ')}) that match your lucky numbers, ensuring
              positive energy alignment and successful outcomes.
            </Text>
          </View>
        </View>
      )}
    </>
  );
};

export default AlternateDate;

const styles = StyleSheet.create({
  sectionCard: { marginVertical: ms(0) },

  flexWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingVertical:ms(20),
  },

  blueSection: { backgroundColor: Colors.bgBlue50, borderColor: Colors.borderBlue300 },
  altCard: {
    width: '48%',
    //backgroundColor: '#DBEAFE',
    //backgroundColor: '#bfdbfe',
    backgroundColor:Colors.bgBlue100,
    borderColor: '#BFDBFE',
    borderRadius: ms(8),
    borderWidth: 1,
    padding: ms(10),
    marginBottom: ms(10),
  },
  altDate: {
    fontSize: fs.sm,
    fontWeight: 'bold',
    color: '#1E40AF',
    textAlign: 'center',
  },
  altDetail: {
    fontSize: fs.s,
    color: '#1D4ED8',
    textAlign: 'center',
    paddingVertical: ms(10),
  },
  altBadge: {
    backgroundColor: '#BFDBFE',
    //backgroundColor:"#a2c9f9ff",
    borderRadius: 20,
    alignSelf: 'center',
    paddingVertical: 5,
    paddingHorizontal: 10,
   // marginTop: ms(5),
  },
  altBadgeText: { fontSize: fs.s, color: '#1E3A8A', fontWeight: '600' },
  blueInfoBox: {
    //backgroundColor: '#bfdbfe',
    backgroundColor:Colors.bgBlue100,
    padding: ms(15),
    borderRadius: ms(10),
    elevation: 2,
    //marginTop: ms(10),
  },
  blueInfoTitle: {
    fontSize: ms(16),
    fontWeight: 'bold',
    color: '#1875d1',
  },
  blueInfoText: {
    fontSize: ms(14),
    fontWeight: 500,
    color: '#1875d1',
    marginTop: ms(10),
  },
  leftText: { textAlign: 'left',  },
});
