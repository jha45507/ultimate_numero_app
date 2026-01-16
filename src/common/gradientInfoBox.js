// import React from 'react';
// import { Text, StyleSheet, ViewStyle } from 'react-native';
// import { Colors } from './color';
// import LinearGradient from 'react-native-linear-gradient';
// import { ms } from 'react-native-size-matters';
// import { fs } from './fontSize';


// const GradientInfoBox = ({
//   text,
//   highlightText,
//   colors = [Colors.primary, Colors.secondary],
//   containerStyle,
//   textStyle,
//   highlightTextStyle,
// }) => {
//   return (
//     <LinearGradient
//       colors={colors}
//       start={{ x: 1, y: 0 }}
//       end={{ x: 0, y: 1 }}
//       style={[styles.gradientInfoBox, containerStyle]}
//     >
//       <Text style={[styles.gradientInfoText, textStyle]}>
//         {text}{' '}
//         {highlightText ? (
//           <Text style={[styles.highlightText, highlightTextStyle]}>
//             {highlightText}
//           </Text>
//         ) : null}
//       </Text>
//     </LinearGradient>
//   );
// };

// export default GradientInfoBox;

// const styles = StyleSheet.create({
//   gradientInfoBox: {
//     borderRadius: ms(5),
//   },
//   gradientInfoText: {
//     fontSize: fs.m,
//     fontWeight: '500',
//     color: Colors.white,
//     lineHeight: 25,
//     textAlign: 'justify',
//     padding: ms(15),
//   },
//   highlightText: {
//     fontWeight: 'bold',
//     color: Colors.highlightColor,
//   },
// });

import React from 'react';
import { Text, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from './color';
import { ms } from 'react-native-size-matters';
import { fs } from './fontSize';

const GradientInfoBox = ({
  text,
  highlightText,
  boldText, 
  text2,
  highlightText2,
  colors = [Colors.primary, Colors.secondary],
  containerStyle,
  textStyle,
  highlightTextStyle,
  boldTextStyle,      
}) => {
  return (
    <LinearGradient
      colors={colors}
      start={{ x: 1, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={[styles.gradientInfoBox, containerStyle]}
    >
      <Text style={[styles.gradientInfoText, textStyle]}>
        {/* First line */}
        {text}{' '}
        {/* {text ? `${text} ` : null} */}
        {/* Bold text (optional) */}
        {/* {boldText ? (
          <Text style={[styles.boldText, boldTextStyle]}>
            {boldText}{' '}
          </Text>
        ) : null} */}
        {highlightText ? (
          <Text style={[styles.highlightText, highlightTextStyle]}>
            {highlightText}
          </Text>
        ) : null}

        {/* Second line (optional) */}
        {(text2 || highlightText2) ? ' ' : null}

        {text2 ? `${text2}${' '}` : null}
        {highlightText2 ? (
          <Text style={[styles.highlightText, highlightTextStyle]}>
            {highlightText2}
          </Text>
        ) : null}
      </Text>
    </LinearGradient>
  );
};

export default GradientInfoBox;

const styles = StyleSheet.create({
  gradientInfoBox: {
    borderRadius: ms(5),
  },
  gradientInfoText: {
    fontSize: ms(12),
    fontWeight: '500',
    color: Colors.white,
    lineHeight: 20,
    textAlign: 'justify',
    padding: ms(10),
  },
  highlightText: {
    fontWeight: 'bold',
    color: Colors.highlightColor,
  },
   boldText: {
    fontWeight: '700',
    color: Colors.highlightColor,
  },
});
