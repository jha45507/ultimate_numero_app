import { Text } from 'react-native';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import { Colors } from './color';
import { fs } from './fontSize';

export const H1 = ({ text }) => (
  <Text
    style={{
      fontSize: fs.xxl,
      textAlign: 'center',
      fontWeight: 400,
      marginVertical: moderateScale(15),
      color: Colors.black,
    }}
  >
    {text}
  </Text>
);

export const H2 = ({ text, style }) => (
  <Text
    style={{
      fontSize: scale(16),
      fontWeight: '600',
      color: Colors.heading,
      ...style,
    }}
  >
    {text}
  </Text>
);

export const H2C = ({ text, style, color }) => (
  <Text
    style={{
      fontSize: scale(16),
      fontWeight: 'bold',
      color: color,
      ...style,
    }}
  >
    {text}
  </Text>
);

export const Para = ({ text, style }) => (
  <Text
    style={{
      fontSize: scale(12),
      // flex: 1,                     // allow text to expand naturally
      // flexShrink: 1,               // prevent overflow in rows
      fontWeight: "400",
      marginVertical: moderateScale(10),
      color: Colors.text,
      lineHeight: 22,
      // textAlign: 'justify',
      textAlign: 'left',
      letterSpacing:moderateScale(0.5),
      ...style,
      // padding: ms(5)
    }}
  >
    {text}
  </Text>
);

export const SmallPara = ({text}) => (
  <Text
    style={{
      fontSize: fs.s,
      marginVertical: ms(5),
      textAlign: 'justify',
      color: Colors.labelColor,
      fontFamily: 'Poppins-Regular',
    }}>
    {text}
  </Text>
);
export const ParaHighlight = ({
  highlight1,
  highlight2,
  textBefore = '',
  textBetween = '',
  textAfter = '',
  style,
  highlightStyle,
}) => {
  return (
    <Text
      style={{
        fontSize: scale(12),
        fontWeight: '500',
        marginVertical: moderateScale(10),
        color: Colors.text,
        lineHeight: 20,
        textAlign: 'left',
        ...style,
      }}
    >
      {textBefore}

      {highlight1 && (
        <Text style={{ fontWeight: '800', ...highlightStyle }}>
          {highlight1}
        </Text>
      )}

      {textBetween}

      {highlight2 && (
        <Text style={{ fontWeight: '800', ...highlightStyle }}>
          {highlight2}
        </Text>
      )}

      {textAfter}
    </Text>
  );
};


export const Spara = ({ text, fw }) => (
  <Text
    style={{
      fontSize: scale(11),
      fontWeight: fw ? fw : 400,
      marginVertical: moderateScale(10),
      color: Colors.text,
      lineHeight: 25,
    }}
  >
    {text}
  </Text>
);

export const Sparac = ({ text, color }) => (
  <Text
    style={{
      fontSize: scale(13),
      fontWeight: 500,
      color: color,
    }}
  >
    {text}
  </Text>
);

export const H3 = ({ text }) => (
  <Text
    style={{
      fontSize: fs.sl,
      fontWeight: 400,
      color: Colors.black,
    }}
  >
    {text}
  </Text>
);

export const BannerHeading = ({text}) => (
  <Text
    style={{
      fontSize: fs.m,
      color: Colors.white,
      marginTop: ms(100),
      textAlign: 'center',
      paddingHorizontal: ms(20),
      fontFamily: 'Poppins-Medium',
      fontWeight: '600',
    }}>
    {text}
  </Text>
);