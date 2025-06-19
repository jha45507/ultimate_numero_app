import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import Modal from 'react-native-modal';
import { ScaledSheet, moderateScale } from 'react-native-size-matters';

const ContentModal = ({ isOpen, onClose, numeroData, frequency, number }) => {
    if (!isOpen || !numeroData) return null;

    const getContentToShow = () => {
        if (frequency === 0) {
            return {
                title: `Number ${number} - Absent`,
                contents: numeroData.absent,
                repeatingContents: numeroData.repeatingAbsent || [],
                showRemedies: true,
                theme: styles.red
            };
        } else if (frequency === 1) {
            return {
                title: `Number ${number} - Present Once`,
                contents: numeroData.present,
                repeatingContents: numeroData.repeatingOnce,
                showRemedies: false,
                theme: styles.blue
            };
        } else if (frequency === 2) {
            return {
                title: `Number ${number} - Present Twice`,
                contents: numeroData.present,
                repeatingContents: numeroData.repeatingTwice,
                showRemedies: false,
                theme: styles.green
            };
        } else {
            return {
                title: `Number ${number} - Present ${frequency} Times`,
                contents: numeroData.present,
                repeatingContents: numeroData.repeatingThriceMore,
                showRemedies: false,
                theme: styles.purple
            };
        }
    };

    const { title, contents, showRemedies, theme, repeatingContents } = getContentToShow();

    return (
        <Modal
            isVisible={isOpen}
            onBackdropPress={onClose}
            useNativeDriver
            style={styles.modal}
        >
            <View style={[styles.container, theme.background]}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={[styles.title, theme.text]}>{title}</Text>
                    <TouchableOpacity onPress={onClose}>
                        <Text style={styles.close}>✕</Text>
                    </TouchableOpacity>
                </View>

                {/* Content */}
                <ScrollView contentContainerStyle={styles.contentContainer}>
                    {/* Number Details */}
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>Number Significance</Text>
                        {contents?.map((text, index) => (
                            <Text key={index} style={styles.paragraph}>{text}</Text>
                        ))}
                    </View>

                    {/* Remedies */}
                    {showRemedies && numeroData.remedies?.length > 0 && (
                        <View style={styles.card}>
                            <Text style={styles.remedyTitle}>Remedies & Solutions</Text>
                            {numeroData.remedies.map((remedy, index) => (
                                <Text key={index} style={styles.paragraph}>{remedy}</Text>
                            ))}
                        </View>
                    )}

                    {/* Frequency Info */}
                    {frequency !== 0 && (
                        <View style={styles.card}>
                            <View style={styles.freqHeader}>
                                <Text style={styles.sectionTitle}>Frequency in Your Grid</Text>
                                <Text style={[styles.freqBadge, theme.badge]}>
                                    {frequency === 0 ? 'Missing' : `Appears ${frequency} time${frequency > 1 ? 's' : ''}`}
                                </Text>
                            </View>
                            {repeatingContents?.map((text, index) => (
                                <Text key={index} style={styles.paragraph}>{text}</Text>
                            ))}
                        </View>
                    )}
                </ScrollView>

                {/* Footer */}
                <TouchableOpacity onPress={onClose} style={styles.footerBtn}>
                    <Text style={styles.footerBtnText}>Close</Text>
                </TouchableOpacity>
            </View>
        </Modal>
    );
};

const styles = ScaledSheet.create({
    modal: {
        justifyContent: 'center',
        margin: 0,
    },
    container: {
        backgroundColor: '#fff',
        marginHorizontal: '20@s',
        borderRadius: '16@s',
        overflow: 'hidden',
        maxHeight: '80%',
    },
    header: {
        padding: '12@s',
        borderBottomWidth: 1,
        borderColor: '#e2e8f0',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    close: {
        fontSize: '18@s',
        color: '#888',
    },
    title: {
        fontSize: '16@s',
        fontWeight: '600',
    },
    contentContainer: {
        padding: '12@s',
    },
    card: {
        backgroundColor: '#f9f9f9',
        padding: '10@s',
        borderRadius: '10@s',
        marginBottom: '12@s',
    },
    sectionTitle: {
        fontWeight: '600',
        fontSize: '14@s',
        marginBottom: '6@s',
    },
    paragraph: {
        fontSize: '13@s',
        color: '#333',
        marginBottom: '6@s',
        lineHeight: '18@s',
    },
    remedyTitle: {
        fontWeight: '600',
        fontSize: '14@s',
        color: '#b91c1c',
        marginBottom: '8@s',
    },
    freqHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    freqBadge: {
        paddingHorizontal: '8@s',
        paddingVertical: '4@s',
        borderRadius: '12@s',
        fontSize: '11@s',
        fontWeight: '600',
    },
    footerBtn: {
        backgroundColor: '#4b5563',
        padding: '12@s',
        alignItems: 'center',
    },
    footerBtnText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: '14@s',
    },

    // Color Themes
    red: {
        background: { backgroundColor: '#fee2e2' },
        text: { color: '#991b1b' },
        badge: { backgroundColor: '#fecaca', color: '#991b1b' },
    },
    blue: {
        background: { backgroundColor: '#dbeafe' },
        text: { color: '#1e3a8a' },
        badge: { backgroundColor: '#bfdbfe', color: '#1e3a8a' },
    },
    green: {
        background: { backgroundColor: '#d1fae5' },
        text: { color: '#065f46' },
        badge: { backgroundColor: '#a7f3d0', color: '#065f46' },
    },
    purple: {
        background: { backgroundColor: '#ede9fe' },
        text: { color: '#6b21a8' },
        badge: { backgroundColor: '#ddd6fe', color: '#6b21a8' },
    },
});

export default ContentModal;
