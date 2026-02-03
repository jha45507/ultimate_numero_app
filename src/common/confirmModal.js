import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ms } from 'react-native-size-matters';
import { Colors } from '../common/color';

const ConfirmModal = ({
  visible,
  title = 'Are you sure?',
  subtitle,
  onYes,
  onNo,
}) => {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onNo}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
         <LinearGradient 
                    colors={[Colors.primary, Colors.secondary,]} 
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    >
            <Text style={styles.title}>{title}</Text>
          </LinearGradient>

          {/* Body */}
          {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}

          {/* Buttons */}
          <View style={styles.buttonRow}>
            <Pressable style={[styles.btn, styles.noBtn]} onPress={onNo}>
              <Text style={styles.noText}>No</Text>
            </Pressable>

            <Pressable style={[styles.btn, styles.yesBtn]} onPress={onYes}>
              <Text style={styles.yesText}>Yes</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ConfirmModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '85%',
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
  },
  header: {
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  title: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center',
    padding:10
  },
  subtitle: {
    padding: 16,
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  btn: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
  },
  noBtn: {
    borderRightWidth: 1,
    borderColor: '#eee',
  },
  yesBtn: {},
  noText: {
    color: '#777',
    fontWeight: '600',
  },
  yesText: {
    color: Colors.primary,
    fontWeight: '700',
  },
});
