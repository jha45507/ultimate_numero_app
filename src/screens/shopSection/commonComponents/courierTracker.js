// ─────────────────────────────────────────
// ADD THESE IMPORTS
// ─────────────────────────────────────────

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { Colors } from '../../../common/color';
import Icon from '../../../common/icons';
import { Para } from '../../../common/TestTag';

// import Icon from '../../common/icons';
// import { Colors } from '../../common/color';


// ─────────────────────────────────────────
// ADD THESE HELPERS ABOVE MyOrders COMPONENT
// ─────────────────────────────────────────

const formatDateTime = (dateStr) => {
  if (!dateStr) return null;

  try {
    const date = new Date(dateStr);

    if (isNaN(date.getTime())) return null;

    return {
      date: date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      time: date.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
  } catch {
    return null;
  }
};

const STATUS_ICON = {
  delivered: 'check-circle',
  'out for delivery': 'truck',
  'shipment received': 'package',
  'shipment picked': 'archive',
  'out for pickup': 'repeat',
  'pickup scheduled': 'calendar',
};

const getStatusIcon = (status) => {
  if (!status) return 'map-pin';

  const lower = status.toLowerCase();

  for (const key of Object.keys(STATUS_ICON)) {
    if (lower.includes(key)) {
      return STATUS_ICON[key];
    }
  }

  return 'map-pin';
};

const CURRENT_STATUS_STYLES = {
  Delivered: {
    bg: '#f0fdf4',
    text: '#15803d',
    border: '#bbf7d0',
  },
  'Out for delivery': {
    bg: '#eff6ff',
    text: '#1d4ed8',
    border: '#bfdbfe',
  },
  'Pending pickup': {
    bg: '#fefce8',
    text: '#a16207',
    border: '#fde68a',
  },
  'In transit': {
    bg: '#eef2ff',
    text: '#4338ca',
    border: '#c7d2fe',
  },
};

const getCurrentStatusStyle = (status) => {
  if (!status) {
    return {
      bg: '#f9fafb',
      text: '#4b5563',
      border: '#e5e7eb',
    };
  }

  for (const key of Object.keys(CURRENT_STATUS_STYLES)) {
    if (status.toLowerCase().includes(key.toLowerCase())) {
      return CURRENT_STATUS_STYLES[key];
    }
  }

  return {
    bg: '#eff6ff',
    text: '#1d4ed8',
    border: '#bfdbfe',
  };
};


// ─────────────────────────────────────────
// ADD THIS COMPONENT ABOVE MyOrders
// ─────────────────────────────────────────

const CourierTracker = ({ courierInfo }) => {
  if (!courierInfo) return null;

  const {
    carrier,
    awb_number,
    expected_delivery_date,
    current_status,
    status_time,
    delhivery_name,
    delhivery_phone,
    status_feed,
    refrence_id,
  } = courierInfo;

  const scans = status_feed?.scan || [];
  const chronologicalScans =
    scans.length > 0 ? [...scans].reverse() : [];

  const expectedDT = formatDateTime(expected_delivery_date);
  const statusDT = formatDateTime(status_time);

  const currentStatusStyle =
    getCurrentStatusStyle(current_status);

  return (
    <View style={styles.courierWrapper}>
      {/* Heading */}
      <View style={styles.courierHeadingRow}>
        <Icon
          type="MaterialCommunityIcons"
          name="truck-delivery-outline"
          size={16}
          color="#6b7280"
        />

        <Text style={styles.courierHeading}>
          Shipment Tracking
        </Text>
      </View>

      {/* Card */}
      <View style={styles.courierCard}>
        {/* Top Row */}
        <View style={styles.courierTopRow}>
          <View style={{ flex: 1 }}>
            <View style={styles.courierCarrierRow}>
              {carrier && (
                <View style={styles.courierCarrierWrap}>
                  <Icon
                    type="Feather"
                    name="package"
                    size={14}
                    color={Colors.primary}
                  />

                  <Text style={styles.courierCarrierText}>
                    {carrier}
                  </Text>
                </View>
              )}

              {awb_number && (
                <View style={styles.awbBadge}>
                  <Text style={styles.awbText}>
                    AWB: {awb_number}
                  </Text>
                </View>
              )}

              {refrence_id && (
                <View style={styles.refBadge}>
                  <Text style={styles.refText}>
                    Ref: {refrence_id}
                  </Text>
                </View>
              )}
            </View>
          </View>

          {current_status && (
            <View
              style={[
                styles.currentStatusBadge,
                {
                  backgroundColor: currentStatusStyle.bg,
                  borderColor: currentStatusStyle.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.currentStatusText,
                  { color: currentStatusStyle.text },
                ]}
              >
                {current_status}
              </Text>
            </View>
          )}
        </View>

        {/* Delivery Dates */}
        <View style={styles.deliveryMetaWrap}>
          {expectedDT && (
            <View style={styles.deliveryMetaRow}>
              <Icon
                type="Feather"
                name="clock"
                size={13}
                color="#3b82f6"
              />

              <Text style={styles.deliveryMetaText}>
                Expected:{' '}
                <Text style={styles.deliveryMetaBold}>
                  {expectedDT.date} at {expectedDT.time}
                </Text>
              </Text>
            </View>
          )}

          {statusDT && current_status && (
            <View style={styles.deliveryMetaRow}>
              <Icon
                type="Feather"
                name="check-circle"
                size={13}
                color="#22c55e"
              />

              <Text style={styles.deliveryMetaText}>
                Last update:{' '}
                <Text style={styles.deliveryMetaBold}>
                  {statusDT.date} at {statusDT.time}
                </Text>
              </Text>
            </View>
          )}
        </View>

        {/* Delivery Agent */}
        {(delhivery_name || delhivery_phone) && (
          <View style={styles.deliveryAgentWrap}>
            {delhivery_name && (
              <View style={styles.deliveryAgentItem}>
                <Icon
                  type="Feather"
                  name="user"
                  size={13}
                  color="#9ca3af"
                />

                <Text style={styles.deliveryAgentText}>
                  Delivery Agent:{' '}
                  <Text style={styles.deliveryAgentBold}>
                    {delhivery_name}
                  </Text>
                </Text>
              </View>
            )}

            {delhivery_phone && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() =>
                  Linking.openURL(`tel:${delhivery_phone}`)
                }
                style={styles.deliveryAgentItem}
              >
                <Icon
                  type="Feather"
                  name="phone"
                  size={13}
                  color={Colors.primary}
                />

                <Text style={styles.deliveryPhone}>
                  {delhivery_phone}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>

      {/* Timeline */}
      {chronologicalScans.length > 0 && (
        <View style={styles.timelineWrap}>
          <Text style={styles.timelineHeading}>
            Tracking History
          </Text>

          <View style={styles.timelineContainer}>
            {chronologicalScans.map((scan, idx) => {
              const isLatest =
                idx === chronologicalScans.length - 1;

              const dt = formatDateTime(scan.date);

              return (
                <View key={idx} style={styles.timelineItem}>
                  {/* Left Side */}
                  <View style={styles.timelineLeft}>
                    {/* Line */}
                    {idx !== chronologicalScans.length - 1 && (
                      <View style={styles.timelineLine} />
                    )}

                    {/* Dot */}
                    <View
                      style={[
                        styles.timelineDot,
                        isLatest && styles.timelineDotActive,
                      ]}
                    >
                      <Icon
                        type="Feather"
                        name={getStatusIcon(scan.status)}
                        size={16}
                        color={
                          isLatest
                            ? Colors.primary
                            : '#6b7280'
                        }
                      />
                    </View>
                  </View>

                  {/* Right */}
                  <View style={styles.timelineRight}>
                    <Text
                      style={[
                        styles.timelineStatus,
                        isLatest && {
                          color: Colors.primary,
                        },
                      ]}
                    >
                      {scan.status || 'Status update'}
                    </Text>

                    {scan.location && (
                      <Text style={styles.timelineLocation}>
                        {scan.location}
                      </Text>
                    )}

                    {dt && (
                      <Text style={styles.timelineDate}>
                        {dt.date} • {dt.time}
                      </Text>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      )}
      {!current_status && !carrier && !awb_number && scans?.length === 0 && (
        <Para style={styles.noTrackingText} text={"No tracking details available yet."}/>
      )}
    </View>
  );
};

export default CourierTracker;


// ─────────────────────────────────────────
// ADD THESE STYLES IN StyleSheet
// ─────────────────────────────────────────
const styles = StyleSheet.create({

courierWrapper: {
  marginTop: 4,
},
noTrackingText: {
  fontSize: 12,
  color: '#9ca3af',
  fontWeight: '400',
},

courierHeadingRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 12,
  gap: 6,
},

courierHeading: {
  fontSize: 11,
  fontWeight: '700',
  color: '#6b7280',
  textTransform: 'uppercase',
  letterSpacing: 0.8,
},

courierCard: {
  backgroundColor: '#ffffff',
  borderWidth: 1,
  borderColor: '#e5e7eb',
  borderRadius: 12,
  padding: 14,
},

courierTopRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  gap: 10,
},

courierCarrierRow: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: 6,
},

courierCarrierWrap: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 5,
},

courierCarrierText: {
  fontSize: 13,
  fontWeight: '700',
  color: '#1f2937',
},

awbBadge: {
  backgroundColor: '#f3f4f6',
  paddingHorizontal: 8,
  paddingVertical: 3,
  borderRadius: 6,
},

awbText: {
  fontSize: 10,
  color: '#6b7280',
  fontWeight: '600',
},

refBadge: {
  backgroundColor: '#f9fafb',
  paddingHorizontal: 8,
  paddingVertical: 3,
  borderRadius: 6,
  borderWidth: 1,
  borderColor: '#e5e7eb',
},

refText: {
  fontSize: 10,
  color: '#9ca3af',
  fontWeight: '600',
},

currentStatusBadge: {
  borderWidth: 1,
  borderRadius: 999,
  paddingHorizontal: 10,
  paddingVertical: 4,
  alignSelf: 'flex-start',
},

currentStatusText: {
  fontSize: 10,
  fontWeight: '700',
},

deliveryMetaWrap: {
  marginTop: 12,
  gap: 8,
},

deliveryMetaRow: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 6,
},

deliveryMetaText: {
  fontSize: 12,
  color: '#6b7280',
},

deliveryMetaBold: {
  color: '#1f2937',
  fontWeight: '600',
},

deliveryAgentWrap: {
  borderTopWidth: 1,
  borderTopColor: '#f3f4f6',
  marginTop: 12,
  paddingTop: 12,
  gap: 8,
},

deliveryAgentItem: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 6,
},

deliveryAgentText: {
  fontSize: 12,
  color: '#6b7280',
},

deliveryAgentBold: {
  color: '#1f2937',
  fontWeight: '600',
},

deliveryPhone: {
  fontSize: 12,
  color: Colors.primary,
  fontWeight: '600',
},

timelineWrap: {
  marginTop: 16,
},

timelineHeading: {
  fontSize: 11,
  fontWeight: '700',
  color: '#6b7280',
  textTransform: 'uppercase',
  letterSpacing: 0.8,
  marginBottom: 12,
},

timelineContainer: {
  paddingLeft: 2,
},

timelineItem: {
  flexDirection: 'row',
  gap: 12,
  paddingBottom: 18,
},

timelineLeft: {
  width: 34,
  alignItems: 'center',
  position: 'relative',
},

timelineLine: {
  position: 'absolute',
  top: 34,
  width: 2,
  bottom: -18,
  backgroundColor: '#e5e7eb',
},

timelineDot: {
  width: 34,
  height: 34,
  borderRadius: 17,
  backgroundColor: '#f3f4f6',
  alignItems: 'center',
  justifyContent: 'center',
},

timelineDotActive: {
  backgroundColor: '#ede9fe',
  borderWidth: 2,
  borderColor: '#c4b5fd',
},

timelineRight: {
  flex: 1,
  paddingTop: 3,
},

timelineStatus: {
  fontSize: 13,
  fontWeight: '600',
  color: '#374151',
},

timelineLocation: {
  fontSize: 11,
  color: '#6b7280',
  marginTop: 2,
},

timelineDate: {
  fontSize: 10,
  color: '#9ca3af',
  marginTop: 3,
},
});