import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import Modal from 'react-native-modal';
import { ScaledSheet, moderateScale, ms, scale } from 'react-native-size-matters';
import { Colors } from '../../../common/color';
import { H2, H2C, Para } from '../../../common/TestTag';
import Icon from '../../../common/icons';
import CommonBox from '../../../common/commonBox';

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
            backdropTransitionOutTiming={0}
            animationIn="slideInUp"
            animationOut="slideOutDown"
            style={styles.modal}
        >
            <View style={[styles.container, theme.background]}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={[styles.title, theme.text]}>{title}</Text>
                    <TouchableOpacity onPress={onClose}>
                        {/* <Text style={styles.close}>✕</Text> */}
                        <Icon name="close-circle-sharp" type="Ionicons" size={ms(28)} color={Colors.text}/>
                    </TouchableOpacity>
                </View>

                {/* Scrollable Content */}
                <ScrollView contentContainerStyle={styles.contentContainer}>
                    {/* Number Significance */}
                    <CommonBox heading={"Number Significance"} containerStyle={{marginTop:ms(0)}}>
                        {/* <H2C text="Number Significance" /> */}
                            {contents?.map((text, index) => (
                                <Para style={{marginVertical:ms(5),fontSize:ms(14),textAlign:'justify'}} key={index} text={text} />
                            ))}
                    </CommonBox>

                    {/* Remedies */}
                    {showRemedies && numeroData.remedies && numeroData.remedies?.length > 0 && (
                        <CommonBox heading="" titleColor={Colors.textRed700} containerStyle={{marginBottom:ms(20)}}>
                            <View style={{flexDirection:'row', justifyContent:'flex-start',marginBottom:ms(10)}}>
                                <Icon type="Foundation" name="lightbulb" size={20} color={Colors.textRed700} style={{marginRight:ms(5)}} />
                                <H2 text={"Remedies & Solutions"} style={{color:Colors.textRed700}}/>
                            </View>
                            {/* <H2C text="Remedies & Solutions" color="#b91c1c" /> */}
                            {/* <Text style={styles.remedyTitle}>Remedies & Solutions</Text> */}
                                {numeroData.remedies.map((remedy, index) => (
                                    <View key={index} style={{flexDirection: 'row',justifyContent:'center',paddingHorizontal:ms(0)}}>
                                        <Icon type="Entypo" name="dot-single" size={30} color={Colors.textRed700} />
                                        <Para style={{marginVertical:ms(5),fontSize:ms(14),width:'95%'}} key={index} text={remedy} />
                                    </View>
                                   
                                ))}
                        </CommonBox>
                    )}

                    {/* Frequency Explanation */}
                    {frequency !== 0 && (
                        <CommonBox containerStyle={{marginBottom:ms(20)}} >
                            <View style={styles.freqHeader}>
                                <H2 text="Frequency in Your Grid" />
                                <Text style={[styles.freqBadge, theme.badge]}>
                                    {frequency === 0 ? 'Missing' : `Appears ${frequency} time${frequency > 1 ? 's' : ''}`}
                                </Text>
                            </View>
                            <View style={{ marginTop: moderateScale(15) }}>
                                {repeatingContents?.map((text, index) => (
                                    <Para style={{marginVertical:ms(5),fontSize:ms(14),textAlign:'justify'}} key={index} text={text} />
                                ))}
                            </View>
                        </CommonBox>
                    )}
                </ScrollView>

                {/* Footer Button */}
                {/* <TouchableOpacity onPress={onClose} style={styles.footerBtn}>
                    <Text style={styles.footerBtnText}>Close</Text>
                </TouchableOpacity> */}
            </View>
        </Modal>
    );
};

const styles = ScaledSheet.create({
    modal: {
        justifyContent: 'flex-end',
        margin: 0,
    },
    container: {
        backgroundColor: '#fff',
        // marginHorizontal: '20@s',
        // borderRadius: '16@s',
        overflow: 'hidden',
        maxHeight: '80%',
        borderTopLeftRadius:ms(20),
        borderTopRightRadius:ms(20),
        
    },
    header: {
        paddingHorizontal: ms(15),
        paddingVertical:ms(15),
        // paddingVertical: '12@s',
        borderBottomWidth: 0.5,
        borderColor: Colors.borderGray300,
        flexDirection: 'row',
        // justifyContent: 'space-around',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    close: {
        fontSize: scale(18),
        color: '#888',
        fontWeight: 'bold',
        paddingHorizontal: ms(15),
        paddingVertical: ms(10),
        // backgroundColor: 'white'
    },
    title: {
        fontSize: scale(16),
        fontWeight: '600',
    },
    contentContainer: {
        padding: scale(12),
    },
    // card: {
    //     backgroundColor: '#f9f9f9',
    //     padding: '10@s',
    //     borderRadius: '10@s',
    //     marginBottom: '12@s',
    // },
    // sectionTitle: {
    //     fontWeight: '600',
    //     fontSize: scale(14),
    //     marginBottom: '6@s',
    // },
    // paragraph: {
    //     fontSize: scale(14),
    //     color: Colors.text,
    //     marginBottom: moderateScale(10),
    //     lineHeight: 25,
    // },
    // remedyTitle: {
    //     fontWeight: '600',
    //     fontSize: scale(14),
    //     color: '#b91c1c',
    //     marginBottom: '8@s',
    // },
    freqHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    freqBadge: {
        paddingHorizontal: scale(8),
        paddingVertical: scale(4),
        borderRadius: scale(12),
        fontSize: scale(11),
        fontWeight: '600',
    },
    // footerBtn: {
    //     backgroundColor: '#4b5563',
    //     padding: '12@s',
    //     alignItems: 'center',
    // },
    footerBtnText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: scale(14),
    },

    // Color Themes
    red: {
        background: { backgroundColor: Colors.bgRed50 },
        text: { color: Colors.textRed700 },
        badge: { backgroundColor: Colors.bgRed100, color: Colors.textRed700 },
    },
    blue: {
        background: { backgroundColor: Colors.bgBlue50},
        text: { color: Colors.textBlue800 },
        badge: { backgroundColor:Colors.bgBlue100, color: Colors.textBlue800 },
    },
    green: {
        background: { backgroundColor: Colors.bgGreen50 },
        text: { color: Colors.textGreen700 },
        badge: { backgroundColor: Colors.bgGreen100, color: Colors.textGreen700 },
    },
    purple: {
        background: { backgroundColor: '#ede9fe' },
        text: { color: '#6b21a8' },
        badge: { backgroundColor: '#ddd6fe', color: '#6b21a8' },
    },
});

export default ContentModal;
