import React, { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { H2, Para } from '../../../common/TestTag';
import { Colors } from '../../../common/color';
import { ms } from 'react-native-size-matters';
import Icon from 'react-native-vector-icons/Feather';

const CourseInfoCard = ({ course }) => {
  const [collapsed, setCollapsed] = useState(false);

  const learnings = [
    'Calculate Life Path Numbers',
    'Understand Destiny Numbers',
    'Interpret Birth Date Meanings',
    'Apply Numerology in Daily Life',
    'Read Number Patterns',
  ];

  return (
    <View style={styles.card}>
      {/* Header Row */}
      <Pressable
        style={styles.headerRow}
        onPress={() => setCollapsed(!collapsed)}
      >
        <H2 text={course?.title || 'Basic of LoShu Grid'} />

        <Icon
          name={collapsed ? 'chevron-up' : 'chevron-down'}
          size={24}
          color={Colors.gray}
        />
      </Pressable>

       <View style={styles.rowBetween}>
            <Para text={`By: ${course?.author || 'JC Chaudhry'}`} />
            <Para text={`Duration: 3h 0m`} />
          </View>

          <Para
            text={`Tap to ${collapsed ? "collapse" : "expand"} course details`}
            //style={styles.collapseText}
          />

      {collapsed && (
        <>
          {/* Author + Duration */}
         

          {/* Description */}
          <Para
            style={styles.description}
            text={
              course?.description ||
              'Learn the basic principles and calculations of numerology to understand your life path and destiny numbers.'
            }
          />

          {/* What you'll learn */}
          <H2 text="What You'll Learn" style={{ marginTop: ms(20) }} />

          {learnings.map((item, index) => (
            <View key={index} style={styles.learnRow}>
              <View style={styles.checkIcon}>
                <Icon name="check" size={14} color="#fff" />
              </View>
              <Para text={item} />
            </View>
          ))}

          {/* Bottom Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <H2 text="6" style={styles.statNumber} />
              <Para text="Videos" />
            </View>

            <View style={styles.statBox}>
              <H2 text="4.8" style={styles.statNumber} />
              <Para text="Rating" />
            </View>
          </View>
        </>
      )}
    </View>
  );
};

export default CourseInfoCard;


const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: ms(16),
    padding: ms(16),
    marginTop: ms(20),
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: ms(10),
  },

  collapseText: {
    color: Colors.gray,
    marginTop: ms(6),
  },

  description: {
    marginTop: ms(14),
    lineHeight: ms(22),
  },

  learnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: ms(12),
  },

  checkIcon: {
    width: ms(20),
    height: ms(20),
    borderRadius: ms(10),
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: ms(10),
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: ms(24),
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: ms(16),
  },

  statBox: {
    alignItems: 'center',
  },

  statNumber: {
    color: '#7B1FA2',
  },
});

