import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import GradientInfoBox from '../../../../common/gradientInfoBox';
import { H2 } from '../../../../common/TestTag';
import GradientButton from '../../../../common/gradientBtn';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import CommonBox from '../../../../common/commonBox';
import { useSelector } from 'react-redux';
import { selectUser } from '../../../../store/userSlice';
import CommonCard from '../../../../common/commonCard';

const RemedyForWealthResult = ({ route, navigation }) => {
  const userData = useSelector(selectUser);

  const remedies = [
    {
      icon: '📿',
      title: 'Wear Tulsi Mala',
      description:
        'Wear a Tulsi mala of five Mukhi Rudraksha to enhance prosperity vibrations.',
    },
    {
      icon: '🥥',
      title: 'Nariyal Daan',
      description:
        'Perform Nariyal Daan (offering coconuts) for removing money obstacles.',
    },
    {
      icon: '✨',
      title: 'Maintain Cleanliness',
      description:
        'Keep your house and surroundings clean — clutter blocks financial flow.',
    },
    {
      icon: '🌱',
      title: 'Green Plants Direction',
      description:
        'Place green plant scenery in the South-East direction of your home/office for wealth energy.',
    },
    {
      icon: '🪵',
      title: 'Use Wooden Items',
      description:
        'Use wooden items in your daily life, such as a wooden pen, wooden table, grafted bamboo, or wooden keychain.',
    },
    {
      icon: '🖼️',
      title: 'Green Plant Pictures',
      description:
        'Keep pictures of green plants in the South-East direction to strengthen money vibrations.',
    },
  ];

  return (
    <Wrapper>
      {/* Welcome Message */}
      <CommonBox style={{marginTop: ms(0),}} heading={`Hello ${userData?.fullName}!`}>
        <Text style={styles.centerText}>💰</Text>
        <H2
          text={`Even if challenges exist, you can strengthen your financial energy with these powerful remedies. These time-tested practices can help attract wealth and remove financial obstacles from your life.`}
          style={styles.h2Calc}
        />
      </CommonBox>

      {/* Remedies Grid */}
      <CommonBox heading={'Wealth Enhancement Remedies'}>
        {remedies.map((remedy, index) => (
          <CommonCard backgroundColor={Colors.bgGreen50}>
            <H2
              text={`${remedy.icon}${'  '}${remedy.title}`}
              style={{ color: Colors.textGreen700, fontSize: fs.sl }}
            />
            <H2
              style={{
                color: Colors.textGreen700,
                textAlign: 'justify',
                fontSize: 16,
                fontWeight: '400',
                marginTop: ms(10),
              }}
              text={remedy.description}
            />
          </CommonCard>
        ))}
      </CommonBox>

      {/* Important Tips */}
      <CommonBox heading={'Important guidelines'}>
        <CommonCard backgroundColor={Colors.bgBlue100}>
          <H2
            text="💡 Consistency is Key"
            style={{ color: Colors.textBlue600 }}
          />
          <H2
            style={{
              color: Colors.textBlue600,
              textAlign: 'justify',
              fontSize: 15,
              fontWeight: '400',
              marginTop: ms(10),
            }}
            text="These remedies work best when practiced consistently over time. Start with 1-2 remedies that resonate with you and gradually incorporate others into your daily routine."
          />
        </CommonCard>
      </CommonBox>
    </Wrapper>
  );
};

export default RemedyForWealthResult;

const styles = StyleSheet.create({
  h2Calc: {
    textAlign: 'justify',
    color: Colors.text,
    marginTop: moderateScale(10),
    fontWeight: '400',
    fontSize: 16,
  },
  centerText: {
    textAlign: 'center',
    fontSize: moderateScale(30),
  },
});
