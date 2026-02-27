import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { ms } from 'react-native-size-matters';
import { Colors } from '../../../common/color';
import Icon from '../../../common/icons';
import { H2, Para } from '../../../common/TestTag';
import CommonCard from '../../../common/commonCard';
import { useSelector } from 'react-redux';
import { selectUser } from '../../../store/userSlice';
import { getCurrencySymbol } from '../../../functions/Payment';


const CourseSubscriptionModal = ({
  visible,
  onClose,
  onBuy,
  loading,
  course,
}) => {
  const user = useSelector(selectUser);
  const isIndian = String(user?.countryCode) === '91';
    const currency = isIndian ? 'INR' : 'USD';
    const currencySymbol = isIndian ? '₹' : '$';
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >
      <View style={styles.overlay}>
        <View style={styles.card}>

          {/* Icon */}
          <View style={styles.iconWrapper}>
            <Icon
              name="lock"
              type="Feather"
              size={26}
              color="#D97706"
            />
          </View>

          {/* Title */}
          {/* <Text style={styles.title}>Payment Required</Text> */}
          <H2 text={"Payment Required"} style={{color:Colors.black,textAlign:'center'}}/>
          <Para style={{textAlign:'center',lineHeight:16}} text={"This video is part of our premium content. Purchase the course to access all premium videos and features."}/>

          {/* Description */}
          {/* <Text style={styles.description}>
            This video is part of our premium content. Purchase the course
            to access all premium videos and features.
          </Text> */}

          {/* Price Card */}
          <CommonCard backgroundColor={Colors.bgGray50} containerStyle={{marginTop:0}}>
            <View style={styles.rowBetween}>
              <Text style={styles.label}>Course Price:</Text>
              <View style={styles.priceRow}>
                <Text style={styles.price}>
                  {/* ₹{course?.price?.INR || 'FREE'} */}
                  {/* {currencySymbol}{course.price?.[currency] || "FREE"} */}
                  {getCurrencySymbol(currency)}{course.price?.[currency] || "FREE"}
                </Text>
                 {course.originalPrice?.[currency] && (
                  <Text style={styles.oldPrice}>
                    {/* ₹{course.originalPrice.INR} */}
                    {getCurrencySymbol(currency)}{course.originalPrice?.[currency]}
                  </Text>
                )}
              </View>
            </View>

            {course?.validity && (
              <View style={[styles.rowBetween, { marginTop: ms(6) }]}>
                <Text style={styles.label}>Access Period:</Text>
                <Text style={styles.validity}>
                  {course.validity} days
                </Text>
              </View>
            )}
          </CommonCard>

          {/* Actions */}
          <View style={styles.buttonRow}>
            <Pressable
              style={styles.cancelBtn}
              onPress={onClose}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>

            <Pressable
              style={styles.buyBtn}
              onPress={onBuy}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buyText}>Buy Now</Text>
              )}
            </Pressable>
          </View>

        </View>
      </View>
    </Modal>
  );
};

export default CourseSubscriptionModal;
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: ms(16),
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: ms(16),
    padding: ms(20),
  },
  iconWrapper: {
    height: ms(48),
    width: ms(48),
    borderRadius: ms(24),
    backgroundColor: '#FEF3C7',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: ms(12),
  },
  title: {
    fontSize: ms(18),
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: ms(6),
  },
  description: {
    fontSize: ms(13),
    color: Colors.gray,
    textAlign: 'center',
    marginBottom: ms(16),
  },
  priceCard: {
    backgroundColor: '#F9FAFB',
    borderRadius: ms(12),
    padding: ms(12),
    marginBottom: ms(20),
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: ms(13),
    fontWeight: '600',
    color: Colors.gray,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: ms(18),
    fontWeight: '700',
    color: '#7B1FA2',
  },
  oldPrice: {
    fontSize: ms(13),
    color: Colors.gray,
    marginLeft: ms(6),
    textDecorationLine: 'line-through',
  },
  validity: {
    fontSize: ms(13),
    fontWeight: '500',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: ms(10),
    marginTop:20
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#E5E7EB',
    paddingVertical: ms(12),
    borderRadius: ms(10),
    alignItems: 'center',
  },
  cancelText: {
    fontWeight: '600',
  },
  buyBtn: {
    flex: 1,
    backgroundColor: '#7B1FA2',
    paddingVertical: ms(12),
    borderRadius: ms(10),
    alignItems: 'center',
  },
  buyText: {
    color: '#fff',
    fontWeight: '700',
  },
});

