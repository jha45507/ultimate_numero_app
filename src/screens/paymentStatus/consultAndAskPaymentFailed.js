import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Button } from '../../common/input';
import Wrap from '../Wrap';
import NewWrap from '../NewWrap';
// import {Button} from '../common/Tags';

const ConsultAndAskPaymentFailed = ({route, navigation}) => {
  //const {code, description, orderId, amount} = route.params || {};

  const { failureResponse } = route.params || {};

  const data = failureResponse?.data;

  const orderId = data?.order_id;
  const amount = data?.amount;
  const isActive = data?.active;
  const currency = data?.currency;
  console.log('❌ Payment Failed Data:', data);
  console.log('❌ Order ID:', orderId);
  console.log('❌ Amount:', amount);
  console.log('❌ Status:', isActive);

  const isFailed = isActive === false;
  const currencySymbol = currency === 'INR' ? '₹' : '$';

  return (
    <NewWrap heading="Payment Confirmation">
      {/* Icon + Title */}
      <View style={styles.heroSection}>
        <View style={styles.iconCircle}>
          <Icon name="cancel" size={30} color="#fff" />
        </View>
        <Text style={styles.title}>Payment Failed</Text>
        {/* <Text style={styles.subtitle}>
          {description || 'Something went wrong. Please try again.'}
        </Text> */}
      </View>

      {/* Table Card */}
      {/* {(orderId || amount) && ( */}
       {data ? (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Transaction Details</Text>

          <View style={styles.divider} />

          {/* Table Header */}
          {/* <View style={styles.tableRow}>
            <Text style={styles.tableHeader}>Field</Text>
            <Text style={styles.tableHeader}>Details</Text>
          </View> */}

          <View style={styles.divider} />

          {/* Order ID Row */}
          {orderId && (
            <View style={[styles.tableRow, styles.tableRowAlt]}>
              <Text style={styles.tableLabel}>Order ID</Text>
              <Text
                style={styles.tableValue}
                numberOfLines={1}
                ellipsizeMode="middle">
                {orderId}
              </Text>
            </View>
          )}

          {/* Amount Row */}
          {amount && (
            <View style={styles.tableRow}>
              <Text style={styles.tableLabel}>Amount</Text>
              <Text style={[styles.tableValue, styles.amountText]}>
               {`${currencySymbol}${amount}`}
              </Text>
            </View>
          )}

          {/* Status Row */}
          
          <View style={[styles.tableRow, styles.tableRowAlt]}>
            <Text style={styles.tableLabel}>Status</Text>
            <View style={styles.statusBadge}>
            <Text style={styles.statusText}>
              {isFailed ? 'Failed' : 'N/A'}
            </Text>
            </View>
          </View>

          <View style={styles.divider} />
        </View>
      // )}
       ) : (
        <Text style={{ textAlign: 'center', marginTop: 20,color: '#888' }}>
          No Failure Data Found
        </Text>
      )}

      {/* Error Code */}
      {/* {code && (
        <Text style={styles.errorCode}>Error Code: {code}</Text>
      )} */}

      {/* Buttons */}
      <View>
        <Button text="Try Again" onPress={() => navigation.goBack()} />

        <Button
          text="Go to Home"
          onPress={() =>
            navigation.navigate('Drawer', {
              screen: 'Tabs',
              params: {screen: 'Home'},
            })
          }
        />
      </View>
    </NewWrap>
  );
};

export default ConsultAndAskPaymentFailed;

const styles = StyleSheet.create({
  // ── Hero Section ──────────────────────────────
  heroSection: {
    alignItems: 'center',
    marginBottom: 15,
    //marginTop: 10,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 50,
    backgroundColor: '#b91c1c',
    alignItems: 'center',
    justifyContent: 'center',
    //marginBottom: 16,
    // Shadow
    shadowColor: '#b91c1c',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#b91c1c',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 13,
    color: '#888',
    textAlign: 'center',
    paddingHorizontal: 30,
    lineHeight: 20,
  },

  // ── Card / Table ──────────────────────────────
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    //marginBottom: 20,
    overflow: 'hidden',
    // Shadow
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 3},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#444',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#fef2f2',
    letterSpacing: 0.4,
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
  },

  // Table rows
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  tableRowAlt: {
    backgroundColor: '#fafafa',
  },
  tableHeader: {
    fontSize: 12,
    fontWeight: '700',
    color: '#b91c1c',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    flex: 1,
  },
  tableLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    flex: 1,
  },
  tableValue: {
    fontSize: 14,
    color: '#222',
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
  amountText: {
    color: '#b91c1c',
    fontWeight: '800',
    fontSize: 15,
  },

  // Status badge
  statusBadge: {
    backgroundColor: '#fee2e2',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  statusText: {
    color: '#b91c1c',
    fontSize: 12,
    fontWeight: '700',
  },

  // ── Error Code ────────────────────────────────
  errorCode: {
    fontSize: 12,
    color: '#bbb',
    textAlign: 'center',
    marginBottom: 16,
  },

  // ── Buttons ───────────────────────────────────
  // buttonGroup: {
  //   marginTop: 8,
  //   //gap: 10,
  // },
  // buttonGap: {
  //   //height: 10,
  // },
});
