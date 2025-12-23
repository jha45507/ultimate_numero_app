import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Circle } from '../../../../common/input';
import { H2 } from '../../../../common/TestTag';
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

  const formatDate = dateString => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getColorStyle = colorName => {
    const colorMap = {
      Red: { backgroundColor: '#ef4444' },
      White: {
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderColor: '#d1d5db',
      },
      Yellow: { backgroundColor: '#facc15' },
      Blue: { backgroundColor: '#3b82f6' },
      Green: { backgroundColor: '#22c55e' },
      Pink: { backgroundColor: '#F472B6' },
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
      Beige: { backgroundColor: '#D6D3D1' },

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
      {/* TOP BOX */}
      {/* <View style={styles.topBox}>
        <Text style={styles.topInfoText}>
          Based on your birth date{' '}
          <Text style={styles.mobileNumberText}>{formatDate(dateOfBirth)}</Text>
          , here are your most auspicious vehicle colors.
        </Text>
      </View> */}
      <GradientInfoBox
        text={`Based on your birth date`}
        highlightText={`${formatDate(dateOfBirth)}${','}`}
        text2={`here are your most auspicious vehicle colors.`}
      />

      {/* NUMBER CALCULATION BOX */}
      {luckyColors === null ? (
        <View style={styles.calcBox}>
          <H2 text="Lucky Vehicle Colors" style={styles.centerText} />

          <View style={styles.circleRow}>
            <Circle num={''} />
            {/* <View style={styles.circleBox}>
              <Circle num={''} />
            </View> */}
          </View>
          <H2
            text={`We're having trouble loading your color recommendations right now. Please try again later or contact support if the issue persists.`}
            style={styles.h2Calc}
          />
        </View>
      ) : (
        <>
          <View style={styles.calcBox}>
            <H2 text="Your Numerological Profile" style={styles.centerText} />

            <View style={styles.circleRow}>
              <Circle num={psychicNumber} title="Your Psychic Number" />
              {/* <View style={styles.circleBox}>
                <Circle num={psychicNumber} />
                <Text style={styles.circleLabel}>Your Psychic Number</Text>
              </View> */}
            </View>
            <H2
              text={`Calculated from your birth date: ${formatDate(
                dateOfBirth,
              )}`}
              style={styles.h2Calc}
            />
          </View>

          {/* Primary Lucky Color */}
          {luckyColors.primary && luckyColors.primary.length > 0 && (
            <CommonBox
              backgroundColor={Colors.bgGreen50}
              borderColor={Colors.borderGreen300}
              heading="Primary Lucky Colors"
            >
              {/* Primary Lucky Color */}

              <>
                <StatusBox text="Most Recommended" iconName="check" />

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

                      <H2
                        text={`From light to dark variations of ${color.toLowerCase()}, all shades will enhance your luck and prosperity.`}
                        style={styles.subTitle}
                      />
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
                  textAlign: 'center',
                  fontSize: ms(12),
                  fontWeight: '500',
                }}
                text="These colors also work well with your numerological profile and provide additional support"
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
                    <Text style={styles.subText}>Supportive Choice</Text>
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
                text="These colors may not align well with your energy and should be avoided if possible"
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
          <CommonBox heading="Color Recommendations">
            <CommonCard backgroundColor={Colors.bgBlue100}>
              <H2 text="Best Practice:" style={{ color: Colors.textBlue700 }} />
              <H2
                style={{
                  color: Colors.textBlue700,
                  textAlign: 'left',
                  fontSize: ms(12),
                  fontWeight: '400',
                  marginTop: ms(10),
                }}
                text="Choose your primary lucky color for maximum positive energy and protection during your travels."
              />
            </CommonCard>
            <CommonCard backgroundColor={Colors.bgOrange50}>
              <H2
                text="Alternative options:"
                style={{ color: Colors.textOrange600 }}
              />
              <H2
                style={{
                  color: Colors.textOrange600,
                  textAlign: 'left',
                  fontSize: ms(12),
                  fontWeight: '400',
                  marginTop: ms(10),
                }}
                text={`If your primary color isn't available, any of the alternative colors will also bring good fortune.`}
              />
            </CommonCard>
          </CommonBox>

          <Warning
            text={
              'Rented house compatibility is analyzed with your psychic number for short-term residence.\nWhile numerology provides guidance for optimal living conditions, practical factors like location, amenities, and budget should be your primary considerations for rental decisions.'
            }
          />
        </>
      )}
    </Wrapper>
  );
};

export default LuckyVehicleColorResult;

const styles = StyleSheet.create({
  topBox: {
    backgroundColor: 'white',
    padding: moderateScale(15),
    borderRadius: moderateScale(10),
    elevation: 2,
    marginBottom: moderateScale(20),
  },
  topInfoText: {
    fontSize: scale(14),
    fontWeight: '400',
    marginVertical: moderateScale(10),
    color: Colors.text,
    lineHeight: 25,
    textAlign: 'justify',
  },
  mobileNumberText: {
    fontWeight: 'bold',
    color: Colors.text,
  },
  calcBox: {
    elevation: 2,
    backgroundColor: 'white',
    padding: moderateScale(15),
    borderRadius: moderateScale(10),
    marginTop: moderateScale(20),
  },
  centerText: { textAlign: 'center' },

  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: moderateScale(20),
    rowGap: ms(10),
    // backgroundColor: '#f4f4f4ff',
    // padding: ms(30),
    //borderRadius: ms(10),
  },
  column: {
    flexDirection: 'column',
    justifyContent: 'center',
    marginTop: moderateScale(20),
    backgroundColor: '#f4f4f4ff',
    padding: ms(15),
    borderRadius: ms(10),
  },
  number: {
    fontSize: scale(24),
    fontWeight: '700',
    color: Colors.black,
  },
  plus: {
    fontSize: scale(22),
    fontWeight: '400',
    color: 'grey',
  },
  h2Calc: {
    textAlign: 'center',
    color: Colors.text,
    marginTop: moderateScale(20),
    fontWeight: '500',
    fontSize: scale(12),
  },
  h2Calc2: {
    textAlign: 'center',
    color: Colors.text,
    marginTop: moderateScale(20),
    fontWeight: '500',
  },

  circleRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: moderateScale(20),
  },
  circleBox: {
    alignItems: 'center',
  },
  circleLabel: {
    fontSize: fs.s,
    fontWeight: '500',
    marginTop: 5,
  },

  compatBox: {
    elevation: 4,
    backgroundColor: 'white',
    padding: ms(15),
    marginTop: ms(20),
    borderRadius: ms(5),
    borderWidth: 0.5,
  },
  greenBorder: {
    borderColor: '#bbf7d0',
    backgroundColor: '#f0fdf4',
  },
  redBorder: {
    borderColor: '#fecaca',
    backgroundColor: '#fef2f2',
  },
  leftText: { textAlign: 'left' },

  statusBox: {
    marginTop: ms(20),
    borderRadius: ms(30),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    padding: ms(15),
    marginHorizontal: 20,
    borderWidth: 1,
  },
  greenBG2: {
    backgroundColor: '#dcfce7',
    borderColor: '#bbf7d0',
  },
  redBG2: {
    backgroundColor: '#fee2e2',
    borderColor: '#fecaca',
  },
  statusText: {
    fontSize: 20,
    fontWeight: '600',
  },
  statusGreen: { color: '#166534' },
  statusRed: { color: '#991b1b' },
  iconMargin: {
    marginRight: 10,
  },

  goodMsg: {
    color: '#15803d',
    fontSize: 11,
    textAlign: 'center',
    marginTop: ms(20),
    fontWeight: '400',
    lineHeight: 18,
  },

  goodInfoCard: {
    backgroundColor: '#dcfce7',
    padding: moderateScale(15),
    borderRadius: moderateScale(10),
    elevation: 2,
    marginTop: moderateScale(10),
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

  badMsg: {
    color: '#dc2626',
    fontSize: 11,
    textAlign: 'center',
    marginTop: ms(20),
    fontWeight: '400',
    lineHeight: 18,
  },
  badInfoText: {
    color: '#b91c1c',
    fontSize: 14,
    textAlign: 'justify',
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
