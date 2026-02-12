import React, { useState } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ms, scale } from 'react-native-size-matters';
import { Appoinment } from '../../../common/images';
import { H2, Para, SmallPara } from '../../../common/TestTag';
import AppointmentModal from './appointmentModal';

const AppointmentCard = ({
  text,
  text1,
  text2,
  category,
  timing,
  country,
  navigation,
}) => {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View>
      <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={() => setModalVisible(true)}>
        {/* Icon Section */}
        <View style={styles.imageWrapper}>
          <Image source={Appoinment} style={styles.image} />
        </View>

        {/* Text Section */}
        <View style={styles.textContainer}>
          <H2 style={{fontSize: scale(12),}} text={text} />
          <SmallPara text={text1} />
          <SmallPara text={text2} />
        </View>
      </TouchableOpacity>

      <AppointmentModal
        category={category}
        timing={timing}
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        country={country}
        navigation={navigation}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: ms(14),
    padding: ms(12),
    marginBottom:ms(12),

    // Android shadow
    elevation: 5,

    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },

  imageWrapper: {
    height: ms(56),
    width: ms(56),
    borderRadius: ms(12),
    backgroundColor: '#F4F6FA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  image: {
    height: ms(36),
    width: ms(36),
    resizeMode: 'contain',
  },

  textContainer: {
    flex: 1,
    marginLeft: ms(12),
  },
});

export default AppointmentCard;
