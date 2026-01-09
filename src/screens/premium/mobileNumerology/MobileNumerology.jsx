import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Wrapper from '../../Wrapper';
import { PremiumText, Square } from '../../../common/input';
import { mobile, user } from '../../../common/images';
import { Para } from '../../../common/TestTag';
import { moderateScale, scale } from 'react-native-size-matters';
import { Colors } from '../../../common/color';

const boxStyle = {
  backgroundColor: 'white',
  padding: moderateScale(15),
  borderRadius: moderateScale(10),
  elevation: 2,
  marginBottom: moderateScale(20),
  // marginTop: moderateScale(20),
};
const MobileNumerology = ({ navigation }) => {
  return (
    <Wrapper>
      {/* <PremiumText text="Mobile Number Analysis" /> */}
      {/* <Para text="Your mobile number is more than just a contact, it’s with you all the day, every
                    day. A lucky number can attract good fortune, success, better relationships, and
                    peace of mind. According to numerology, a number that matches your personal
                    energy can improve your confidence, reduce stress, and help you achieve your
                    goals more smoothly."  /> */}

      <PremiumText
        text={`Your mobile number is more than just a contact, it’s with you all the day, every day. A lucky number can attract good fortune, success, better relationships, and peace of mind. According to numerology, anumber that matches your personal energy can improve your confidence, reduce stress, and help you achieve your goals more smoothly.`}
      />

      {/* <View style={boxStyle}>
        <Text
          style={{
            fontSize: scale(14),
            color: Colors.text,
            lineHeight: 25,
            textAlign: 'justify',
            marginVertical: moderateScale(10),
          }}
        >
          Your mobile number is more than just a contact, it’s with you all the
          day, every day. A lucky number can attract good fortune, success,
          better relationships, and peace of mind. According to numerology, a
          number that matches your personal energy can improve your confidence,
          reduce stress, and help you achieve your goals more smoothly.
        </Text>
      </View> */}
      <View
        style={{
          flexWrap: 'wrap',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Square
          onPress={() => navigation.navigate('MobileExistingNumber')}
          source={mobile}
          text="Existing Number"
        />
        <Square
          onPress={() => navigation.navigate('MobileNewNumber')}
          source={mobile}
          text="New Number"
        />
        {/* </View> */}
      </View>
    </Wrapper>
  );
};

export default MobileNumerology;
const styles = StyleSheet.create({});

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: '#fff',
//     borderRadius: 12,
//     padding: 16,
//     marginVertical: 8,
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
// });
// import { StyleSheet, Text, View } from 'react-native';
// import React from 'react';
// import Wrapper from '../../Wrapper';
// import { Square } from '../../../common/input';
// import { user } from '../../../common/images';
// import { Para } from '../../../common/TestTag';
// import LinearGradient from 'react-native-linear-gradient';
// import { Colors } from '../../../common/color';

// const MobileNumerology = () => {
//   return (
//     <Wrapper>

//       {/* 🔹 Combined Gradient + Card Container */}
//       <View style={styles.gradientCard}>

//         {/* Gradient Header */}
//         <LinearGradient
//           colors={[Colors.primary, Colors.secondary]}
//           start={{ x: 0, y: 0 }}
//           end={{ x: 1, y: 0 }}
//           style={styles.gradientHeader}
//         >
//           <Text style={styles.headerText}>Mobile Number Analysis</Text>
//         </LinearGradient>

//         {/* White Card Body */}
//         <View style={styles.cardContent}>
//           <Para
//             text="Your mobile number is more than just a contact, it’s with you all the day, every day. A lucky number can attract good fortune, success, better relationships, and peace of mind. According to numerology, a number that matches your personal energy can improve your confidence, reduce stress, and help you achieve your goals more smoothly."
//             style={{ textAlign: 'justify', fontWeight: '500' }}
//           />

//           <View
//             style={{
//               flexWrap: 'wrap',
//               flexDirection: 'row',
//               justifyContent: 'space-between',
//               alignItems: 'center',
//             }}
//           >
//             <Square
//               onPress={() => navigation.navigate('MarriageAge')}
//               source={user}
//               text="Existing Number"
//             />
//             <Square
//               onPress={() => navigation.navigate('MarriagePartner')}
//               source={user}
//               text="New Number"
//             />
//           </View>
//         </View>

//       </View>
//     </Wrapper>
//   );
// };

// export default MobileNumerology;

// const styles = StyleSheet.create({
//   /* 🔹 Full Card Wrapper */
//   gradientCard: {
//     borderRadius: 16,
//     marginTop: 10,
//     marginBottom: 15,
//     overflow: 'hidden', // required for rounded gradient top
//     backgroundColor: '#fff',
//     elevation: 4,
//     shadowColor: '#000',
//     shadowOpacity: 0.15,
//     shadowRadius: 6,
//   },

//   /* 🔹 Gradient Section */
//   gradientHeader: {

//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   headerText: {
//     color: '#fff',
//     fontSize: 22,
//     fontWeight: '700',
//     textAlign: 'center',
//     padding:20
//   },

//   /* 🔹 Card Body (White Area) */
//   cardContent: {
//     padding: 18,
//     backgroundColor: '#fff',
//   },
// });
