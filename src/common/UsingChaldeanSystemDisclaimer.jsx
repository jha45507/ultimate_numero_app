import { Text, View } from 'react-native';
import React from 'react';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import { H2, Para } from './TestTag';
import { fs } from './fontSize';
import Icon from './icons';
import { Colors } from './color';

const UsingChaldeanSystemDisclaimer = () => {
  return (
    <View
      style={{
        backgroundColor: '#FFF9C4', // light yellow
        padding: moderateScale(15),
        borderRadius: moderateScale(10),
        marginTop: moderateScale(20),
        borderWidth: 1,
        borderColor: '#FBC02D', // darker yellow border
        elevation: 2,
      }}
    >
      <H2 text="⚠️ Important Notice" />
      <Text
        style={{
          fontSize: scale(14),
          color: '#795548', // brown text for contrast
          lineHeight: 25,
          textAlign: 'justify',
          marginTop: moderateScale(10),
        }}
      >
        Our application uses the{' '}
        <Text style={{ fontWeight: 'bold' }}>Chaldean numerology system</Text>{' '}
        for all name-based calculations. Results and interpretations are based
        on this system, which may differ from other numerology methods.
      </Text>
    </View>
  );
};

export default UsingChaldeanSystemDisclaimer;

export const Disclaimer = () => {
  return (
    <View
      style={{
        backgroundColor: '#FFF9C4', // light yellow
        padding: moderateScale(15),
        borderRadius: moderateScale(10),
        marginTop: moderateScale(20),
        borderWidth: 1,
        borderColor: '#FBC02D', // darker yellow border
        elevation: 2,
      }}
    >
      {/* <H2 text="⚠️ Important Notice" /> */}
      <Text
        style={{
          fontSize: scale(14),
          color: '#795548', // brown text for contrast
          lineHeight: 25,
          textAlign: 'justify',
          marginTop: moderateScale(10),
        }}
      >
        <Text style={{ fontWeight: 'bold' }}>⚠️ Karmic Debt Present:</Text> You
        have karmic lessons to address from past lives through these numbers.
      </Text>
    </View>
  );
};

export const Nodisclaimer = () => {
  return (
    <View
      style={{
        backgroundColor: '#c6f5e7ff', // light yellow
        padding: moderateScale(15),
        borderRadius: moderateScale(10),
        marginTop: moderateScale(20),
        borderWidth: 1,
        borderColor: '#065f46', // darker yellow border
        elevation: 2,
      }}
    >
      <Text
        style={{
          fontSize: scale(14),
          color: '#795548', // brown text for contrast
          lineHeight: 25,
          textAlign: 'justify',
          marginTop: moderateScale(10),
        }}
      >
        <Text style={{ fontWeight: 'bold' }}>✓ Clear Path:</Text> You do not
        carry direct karmic debt numbers, suggesting fewer past-life burdens to
        resolve.
      </Text>
    </View>
  );
};

export const Info = ({ text }) => {
  return (
    <View
      style={{
        backgroundColor: '#cce4f8ff', // light yellow
        padding: moderateScale(15),
        borderRadius: moderateScale(10),
        marginTop: moderateScale(20),
        borderWidth: 1,
        borderColor: '#689af8ff', // darker yellow border
        elevation: 2,
      }}
    >
      <Text
        style={{
          fontSize: scale(14),
          color: '#795548', // brown text for contrast
          lineHeight: 25,
          textAlign: 'justify',
          marginTop: moderateScale(10),
        }}
      >
        <Text style={{ fontWeight: 'bold' }}>ⓘ Karmic Wisdom:</Text> {text}
      </Text>
    </View>
  );
};

export const RightResult = ({ text, text1, color }) => {
  return (
    <View
      style={{
        backgroundColor: color ? color : '#c6f5e7ff', // light yellow
        padding: moderateScale(15),
        borderRadius: moderateScale(10),
        marginTop: moderateScale(20),
        borderWidth: 1,
        borderColor: color ? color : '#065f46', // darker yellow border
        elevation: 2,
      }}
    >
      {text && (
        <Text
          style={{
            fontSize: scale(14),
            color: '#795548', // brown text for contrast
            lineHeight: 25,
            textAlign: 'justify',
            marginTop: moderateScale(10),
            fontWeight: 'bold',
          }}
        >
          {text}
        </Text>
      )}

      <Text
        style={{
          fontSize: scale(14),
          color: '#795548', // brown text for contrast
          lineHeight: 25,
          textAlign: 'justify',
          marginTop: text && moderateScale(10),
        }}
      >
        <Text>{text1}</Text>
      </Text>
    </View>
  );
};

export const Information = ({ text }) => {
  return (
    <View
      style={{
        backgroundColor: '#cce4f8ff',
        padding: ms(10),
        borderRadius: ms(5),
        marginBottom: ms(20),
        borderWidth: 1,
        borderColor: '#689af8ff',
        elevation: 2,
      }}
    >
      <Text
        style={{
          fontSize: fs.m,
          color: '#795548',
          lineHeight: 25,
          textAlign: 'justify',
        }}
      >
        <Text style={{ fontWeight: 'bold' }}>Note:</Text> {text}
      </Text>
    </View>
  );
};

// export const Warning = ({ text }) => {

//     return (
//         <View
//             style={{
//                 backgroundColor: '#FFF9C4', // light yellow
//                 padding: moderateScale(15),
//                 borderRadius: moderateScale(10),
//                 marginTop: moderateScale(20),
//                 borderWidth: 1,
//                 borderColor: '#FBC02D', // darker yellow border
//                 elevation: 2
//             }}
//         >
//             {/* <H2 text="⚠️ Important Notice" /> */}
//             <Text
//                 style={{
//                     fontSize: scale(14),
//                     color: '#795548', // brown text for contrast
//                     lineHeight:25,
//                     textAlign: 'justify',
//                     // marginTop: moderateScale(10),
//                 }}
//             >
//                 {/* Our application uses the{' '} */}
//                 <Text style={{ fontWeight: 'bold' }}>ⓘ Important Note:</Text>{' '}
//                 {text}
//             </Text>
//         </View>
//     );
// };

export const Warning = ({
  text,
  title = 'Important Note:',
  backgroundColor = '#FFF9C4', // default bg
  borderColor = '#FBC02D', // default border
  textColor = '#795548',
  titleColor = '#795548', // default text
  iconName = 'information-circle-outline', // default icon
  iconColor = '#795548', // default icon color
  iconSize = scale(18),
  showIcon = true,
  iconType = 'Ionicons',
  containerStyle = {},
}) => {
  return (
    <View
      style={[{
        backgroundColor,
        //padding: moderateScale(15),
        paddingHorizontal: moderateScale(10),
        paddingVertical: moderateScale(10),
        borderRadius: moderateScale(10),
        marginTop: moderateScale(20),
        borderWidth: 1,
        borderColor,
        elevation: 2,
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom:10
      },containerStyle]}
    >
      {showIcon && (
        <Icon
          name={iconName}
          type={iconType}
          size={iconSize}
          color={iconColor}
          style={{ marginRight: moderateScale(8), marginTop: 2 }}
        />
      )}

      <View style={{ flex:1}}>
        <Text
          style={{
            fontSize: scale(12),
            fontWeight: '700',
            color: titleColor,
            //marginBottom: text ? 6 : 0,
            textAlign: 'left',
            lineHeight: 24,
          }}
        >
          {title}
          {text && (
            <Text
              style={{
                fontWeight: '500',
                fontSize: scale(12),
                color: textColor,
              }}
            >
              {text}
            </Text>
          )}
        </Text>
      </View>
    </View>
  );
};

export const LuckyAndAvoid = ({ h, i, t, c,hc }) => {
  const headingColor = hc ? hc : Colors.heading; 
  return (
    <View style={{}}>
      <H2 text={h} style={{ color: headingColor }} />
      {t.map(ele => (
        <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
          <Text style={{ color: c, fontWeight: '900', fontSize: fs.m }}>
            {i}
          </Text>
          <View style={{ flex: 1, marginLeft: moderateScale(5) }}>
            <Para style={{marginVertical:8}} text={ele} />
          </View>
        </View>
      ))}
    </View>
  );
};
