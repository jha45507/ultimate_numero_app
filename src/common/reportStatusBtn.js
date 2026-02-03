import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
} from 'react-native';
import Icon from './icons';
import { Colors } from './color';
import { moderateScale, ms, scale } from 'react-native-size-matters';


const ReportStatusButton = ({
  text = 'Report Generating...',
  loading = true,

  showLeftIcon = false,
  leftIconType = 'Ionicons',
  leftIconName = 'warning',
  leftIconSize = 22,
  leftIconColor,

  backgroundColor = '#FFF7D6',
  borderColor = '#FACC15',
  textColor = '#F59E0B',
  infoText = 'Your report is being generated and will be available soon. This usually takes a few moments.',
}) => {
  const [showInfo, setShowInfo] = useState(false);
  const resolvedIconColor = leftIconColor || textColor;
  return (
    <>
      {/* STATUS BUTTON */}
      <View style={[styles.container, { backgroundColor, borderColor }]}>
        {/* Loader */}
        {/* LEFT: ICON or LOADER */}
        {showLeftIcon ? (
          <Icon
            type={leftIconType}
            name={leftIconName}
            size={leftIconSize}
            color={resolvedIconColor}
          />
        ) : loading ? (
          <ActivityIndicator size="small" color={textColor} />
        ) : null}
        {/* {loading && (
          <ActivityIndicator size="small" color={textColor} />
        )} */}

        {/* Text */}
        <Text style={[styles.text, { color: textColor }]}>
          {text}
        </Text>

        {/* Info Icon */}
        <TouchableOpacity onPress={() => setShowInfo(true)}>
          <Icon
            type="Ionicons"
            name="information-circle-outline"
            size={22}
            color={textColor}
          />
        </TouchableOpacity>
      </View>

      {/* INFO MODAL */}
      <Modal transparent animationType="fade" visible={showInfo}>
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Icon
              type="Ionicons"
              name="information-circle"
              size={40}
              color={Colors.primary}
            />
            <Text style={styles.modalText}>{infoText}</Text>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setShowInfo(false)}
            >
              <Text style={styles.closeText}>Got it</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default ReportStatusButton;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ms(10),
    paddingVertical: ms(10),
    paddingHorizontal: ms(12),
    borderRadius: ms(8),
    borderWidth: 0.8,
    justifyContent: 'space-between',
    marginTop: moderateScale(25),
  },
  text: {
    flex: 1,
    fontSize: scale(12),
    fontWeight: '600',
    //marginLeft: 8,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    width: '85%',
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  modalText: {
    marginTop: 12,
    fontSize: 14,
    textAlign: 'center',
    color: Colors.text,
  },
  closeBtn: {
    marginTop: 16,
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 10,
  },
  closeText: {
    color: Colors.white,
    fontWeight: '600',
  },
});
