import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Circle } from '../../../../common/input';
import { H2, Para } from '../../../../common/TestTag';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import Icon from 'react-native-vector-icons/FontAwesome';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import CommonBox from '../../../../common/commonBox';
import StatusBox from '../../../../common/statusBox';
import CommonCard from '../../../../common/commonCard';
import GradientInfoBox from '../../../../common/gradientInfoBox';

const LuckyVehicleColorResult = ({ route, navigation }) => {
  const data = route?.params?.data || {};
  console.log(route?.params?.data);

  const luckyColors = data?.luckyColors || {};

  const primaryColors = Array.isArray(luckyColors.primary)
    ? luckyColors.primary
    : [];

  const secondaryColors = Array.isArray(luckyColors.secondary)
    ? luckyColors.secondary
    : [];

  const avoidColors = Array.isArray(luckyColors.avoid) ? luckyColors.avoid : [];

  const dateOfBirth = data?.dateOfBirth || 'N/A';

  const psychicNumber = data?.psychicNumber ?? '0';

  // const formatDate = dateString => {
  //   return new Date(dateString).toLocaleDateString('en-US', {
  //     year: 'numeric',
  //     month: 'long',
  //     day: 'numeric',
  //   });
  // };
  const formatDate = (date) => {
    date = new Date(date);
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
  };

  const getColorStyle = colorName => {
    const colorMap = {
      Red: { backgroundColor: '#FF0000' },
      White: {
        backgroundColor: '#FFFFFF',
        //borderWidth: 2,
        //borderColor: '#d1d5db',
      },
      Yellow: { backgroundColor: '#FFFF00' },
      Blue: { backgroundColor: '#0000FF' },
      Green: { backgroundColor: '#008000' },
      Pink: { backgroundColor: '#FFC0CB' },
      Purple: { backgroundColor: '#A855F7' },
      Black: { backgroundColor: '#000000' },
      Orange: { backgroundColor: '#F97316' },
      Cream: { backgroundColor: '#FEF3C7' },
      'Light Blue': { backgroundColor: '#93C5FD' },
      Gold: { backgroundColor: '#EAB308' },
      Gray: { backgroundColor: '#6B7280' },
      Grey: { backgroundColor: '#6B7280' },
      Silver: { backgroundColor: '#D1D5DB' },
      Violet: { backgroundColor: '#8B5CF6' },
      'Sea Green': { backgroundColor: '#14B8A6' },
      'Dark Blue': { backgroundColor: '#1E40AF' },
      Brown: { backgroundColor: '#92400E' },
      'Dark Colors': { backgroundColor: '#1F2937' },
      'Dark Green': { backgroundColor: '#166534' },
      Beige: { backgroundColor: '#f5f5f4' },

      // React Native doesn't support gradients directly
      'Bright Colors': { backgroundColor: '#EF4444' },
    };

    return colorMap[colorName] || { backgroundColor: '#9CA3AF' };
  };

  const getColorShades = colorName => {
    const shadeMap = {
      'Light Blue': ['#DBEAFE', '#BFDBFE', '#93C5FD', '#60A5FA'],
      Yellow: ['#FEF08A', '#FDE047', '#FACC15', '#EAB308'],
      Gray: ['#D1D5DB', '#9CA3AF', '#6B7280', '#4B5563'],
      Green: ['#86EFAC', '#4ADE80', '#22C55E', '#16A34A'],
      'Dark Blue': ['#1D4ED8', '#1E40AF', '#1E3A8A', '#0F172A'],
      Black: ['#374151', '#1F2937', '#111827', '#000000'],
      Red: ['#F87171', '#EF4444', '#DC2626', '#B91C1C'],
      Beige: ['#E7E5E4', '#D6D3D1', '#A8A29E', '#FDE68A'],
      Orange: ['#FDBA74', '#FB923C', '#F97316', '#EA580C'],
      Gold: ['#FACC15', '#EAB308', '#FBBF24', '#F59E0B'],
      Brown: ['#B45309', '#92400E', '#57534E', '#44403C'],
      Purple: ['#C084FC', '#A855F7', '#9333EA', '#7E22CE'],
      White: ['#FFFFFF', '#FAFAFA', '#F5F5F4', '#FAFAFA'],
      Silver: ['#E5E7EB', '#D1D5DB', '#CBD5E1', '#D4D4D8'],
    };

    return shadeMap[colorName] || [getColorStyle(colorName).backgroundColor];
  };

  return (
    <Wrapper>
      <GradientInfoBox
        text={`Based on your birth date`}
        highlightText={`${formatDate(dateOfBirth)}${','}`}
        text2={`here are your most auspicious vehicle colors.`}
      />

      {/* NUMBER CALCULATION BOX */}
      {luckyColors === null ? (
          <CommonCard text="Lucky Vehicle Colors">
          <View style={styles.circleRow}>
            <Circle num={''} />
          </View>
          <Para
            text={`We're having trouble loading your color recommendations right now. Please try again later or contact support if the issue persists.`}
            style={styles.centerText}
          />
        </CommonCard>
      ) : (
        <>
          <CommonCard text="Your Numerological Profile">
            <View style={styles.circleRow}>
              <Circle num={psychicNumber} title="Your Psychic Number" />
            </View>
            <Para
              text={`Calculated from your birth date: ${formatDate(
                dateOfBirth,
              )}`}
              style={styles.centerText}
            />
          </CommonCard>

          {/* Primary Lucky Color */}
          {luckyColors.primary && luckyColors.primary.length > 0 && (
            <CommonBox
              backgroundColor={Colors.bgGreen50}
              borderColor={Colors.borderGreen300}
              heading="Primary Lucky Colors"
            >
              {/* Primary Lucky Color */}

              <>
                <StatusBox text="Most Recommended" iconName="check" containerStyle={{padding:ms(10)}} textStyle={{fontSize:ms(14)}} iconSize={16} />

                {luckyColors.primary.map((color, index) => {
                  const bgColor = getColorStyle[color] || color.toLowerCase();

                  return (
                    <View
                      key={index}
                      style={{ alignItems: 'center', marginTop: ms(20) }}
                    >
                      <View
                        style={{
                          width: moderateScale(64),
                          height: moderateScale(64),
                          borderRadius: moderateScale(32),
                          backgroundColor: bgColor,
                          shadowColor: '#000',
                          shadowOffset: { width: 0, height: 2 },
                          shadowOpacity: 0.2,
                          shadowRadius: 3,
                          elevation: 4,
                          //marginBottom: moderateScale(6),
                        }}
                      />
                      <H2
                        style={styles.title}
                        text={`All shades of ${color}`}
                      />

                      {/* </H2> */}
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'center',
                          marginTop: 12,
                          //marginBottom: 16,
                        }}
                      >
                        {getColorShades(color).map((shade, index) => {
                          const isLight =
                            shade === '#FFFFFF' ||
                            shade === '#FAFAFA' ||
                            shade === '#F5F5F4';

                          return (
                            <View
                              key={index}
                              style={{
                                width: moderateScale(32),
                                height: moderateScale(32),
                                borderRadius: moderateScale(4),
                                backgroundColor: shade,
                                opacity: 0.8,
                                marginHorizontal: moderateScale(4),

                                // Border for light colors
                                borderWidth: isLight ? 1 : 0,
                                borderColor: isLight
                                  ? '#D1D5DB'
                                  : 'transparent',

                                // Shadow (iOS)
                                shadowColor: '#000',
                                shadowOffset: { width: 0, height: 1 },
                                shadowOpacity: 0.08,
                                shadowRadius: 1,

                                // Shadow (Android)
                                elevation: 2,
                              }}
                            />
                          );
                        })}
                      </View>

                      {/* <H2
                        text={`From light to dark variations of ${color.toLowerCase()}, all shades will enhance your luck and prosperity.`}
                        style={styles.subTitle}
                      /> */}
                    </View>
                  );
                })}
              </>
            </CommonBox>
          )}

          {/* Secondary Lucky Color */}
          {luckyColors.secondary && luckyColors.secondary.length > 0 && (
            <CommonBox heading="Secondary Lucky Colors">
              <H2
                style={{
                  color: Colors.text,
                  //textAlign: 'center',
                  fontSize: ms(12),
                  fontWeight: '500',
                }}
                text="These colours blend perfectly with your Psychic Number, surrounding you with calm, confidence, and smooth drives."
              />

              {luckyColors.secondary.map((color, index) => (
                <CommonCard backgroundColor={Colors.bgBlue100}>
                  <View
                    key={index}
                    style={{ alignItems: 'center', marginTop: ms(20) }}
                  >
                    {/* Main Color Circle */}
                    <View
                      style={[
                        styles.mainCircle,
                        getColorStyle(color), // should return a style object
                        color === 'White' && styles.whiteBorder,
                      ]}
                    />

                    {/* Heading */}
                    <Text style={styles.heading}>All shades of {color}</Text>

                    {/* Color Shades */}
                    <View style={styles.shadeRow}>
                      {getColorShades(color)
                        .slice(0, 4)
                        .map((shade, shadeIndex) => {
                          const isLight =
                            shade === '#FFFFFF' ||
                            shade === '#FAFAFA' ||
                            shade === '#F5F5F4';

                          return (
                            <View
                              key={shadeIndex}
                              style={[
                                styles.shadeBox,
                                { backgroundColor: shade },
                                isLight && styles.lightBorder,
                              ]}
                            />
                          );
                        })}
                    </View>

                    {/* Description */}
                    {/* <Text style={styles.subText}>Supportive Choice</Text> */}
                    <Text style={styles.subText}>
                      Consider these {color.toLowerCase()} variations as
                      complementary options
                    </Text>
                  </View>
                </CommonCard>
              ))}
            </CommonBox>
          )}
          {/* Colors to Avoid */}
          {luckyColors.avoid && luckyColors.avoid.length > 0 && (
            <CommonBox
              heading="Colors to Avoid"
              backgroundColor={Colors.bgRed50}
              borderColor={Colors.borderRed300}
            >
              <H2
                style={{
                  color: Colors.textRed700,
                  textAlign: 'left',
                  fontSize: ms(12),
                  fontWeight: '400',
                }}
                text="These shades clash with your Psychic Number."
              />

              {luckyColors.avoid.map((color, index) => (
                <CommonCard backgroundColor={Colors.bgRed100}>
                  <View
                    key={index}
                    style={{ alignItems: 'center', marginTop: ms(20) }}
                  >
                    {/* Main Color Circle */}
                    <View
                      style={[
                        styles.mainCircle,
                        getColorStyle(color), // should return a style object
                        color === 'White' && styles.whiteBorder,
                      ]}
                    />

                    {/* Heading */}
                    <Text
                      style={[styles.heading, { color: Colors.textRed800 }]}
                    >
                      All shades of {color}
                    </Text>

                    {/* Color Shades */}
                    <View style={styles.shadeRow}>
                      {getColorShades(color)
                        .slice(0, 4)
                        .map((shade, shadeIndex) => {
                          const isLight =
                            shade === '#FFFFFF' ||
                            shade === '#FAFAFA' ||
                            shade === '#F5F5F4';

                          return (
                            <View
                              key={shadeIndex}
                              style={[
                                styles.shadeBox,
                                { backgroundColor: shade },
                                isLight && styles.lightBorder,
                              ]}
                            />
                          );
                        })}
                    </View>

                    {/* Description */}
                    <Text
                      style={[
                        styles.subText,
                        { color: Colors.textRed700 },
                      ]}
                    >
                      Avoid
                    </Text>
                    <Text
                      style={[
                        styles.subText,
                        { color: Colors.textRed700 },
                      ]}
                    >
                      {`It's recommended to avoid all variations of ${color.toLowerCase()}`}
                    </Text>
                  </View>
                </CommonCard>
              ))}
            </CommonBox>
          )}

          {/* Recommendations */}
          {/* <CommonBox heading="Color Recommendations">
            <CommonCard text="Best Practice:" textStyle={{ color: Colors.textBlue800 }} backgroundColor={Colors.bgBlue50}>
              <Para style={{color: Colors.textBlue600,}} text="Choose your primary lucky color for maximum positive energy and protection during your travels."/>
            </CommonCard>
            <CommonCard text="Alternative options:" textStyle={{ color: Colors.textOrange600 }} backgroundColor={Colors.bgOrange50}>
              <Para style={{color: Colors.textOrange600,}} text="If your primary color isn't available, any of the alternative colors will also bring good fortune."/>
            </CommonCard>
          </CommonBox> */}

          <Warning text={' Lucky colors are based on numerological calculations from your birth date.'}/>
        </>
      )}
    </Wrapper>
  );
};

export default LuckyVehicleColorResult;
const styles = StyleSheet.create({
  centerText: { textAlign: 'center' },
  circleRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: moderateScale(20),
  },
  title: {
    fontSize: moderateScale(20),
    fontWeight: 'bold',
    textAlign: 'center',
    color: Colors.textGreen800,
    marginTop: ms(10),
  },
  subTitle: {
    color: Colors.textGreen700,
    // color:'#15803d',
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 18,
    marginTop: ms(10),
  },
  mainCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginBottom: 12,
    opacity:0.7,
    elevation: 4, // shadow (Android)
    shadowColor: '#000', // shadow (iOS)
    shadowOpacity: 0.2,
    shadowRadius: 1,
    //shadowOffset: { width: 0, height: 2 },
  },
  whiteBorder: {
    borderWidth: 2,
    borderColor: '#D1D5DB',
  },
  heading: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E40AF', // blue-800
    textAlign: 'center',
  },
  shadeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 12,
  },
  shadeBox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    marginHorizontal: 4,
    opacity:0.7
  },
  lightBorder: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  subText: {
    fontSize: 12,
    color: '#2563EB', // blue-600
    marginTop: 4,
    textAlign: 'center',
  },
});
