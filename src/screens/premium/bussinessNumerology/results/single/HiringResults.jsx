import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { moderateScale, ms } from 'react-native-size-matters';
import Wrapper from '../../../../Wrapper';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../../../../../common/color';
import { fs } from '../../../../../common/fontSize';
import { Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';
import { H2, Para } from '../../../../../common/TestTag';
import GradientInfoBox from '../../../../../common/gradientInfoBox';
import CommonCard from '../../../../../common/commonCard';
import StatusBox from '../../../../../common/statusBox';
import CommonBox from '../../../../../common/commonBox';

const HiringResults = ({ route }) => {
    const {
        ownerDob = '',
        empDob = '',
        brandName = '',
        businessAddress = '',
        isLuckyHiring = false,
    } = route.params.data || {};

    return (
        <Wrapper>
            {/* Header Section */}
            {/* <View style={styles.headerCard}>
                <LinearGradient
                    colors={[Colors.primary, Colors.secondary]}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={styles.gradient}
                >
                    <Text style={styles.headerText}>
                        Hiring compatibility analysis for{' '}
                        <Text style={styles.highlight}>{brandName}</Text>
                    </Text>
                </LinearGradient>
            </View> */}
            <GradientInfoBox
              highlightText={brandName}
              text={`Hiring compatibility analysis for`}
            />
            {/* Overall Compatibility Result */}
            <CommonBox heading={"Hiring Recommendation"} textStyle={{textAlign:"center"}} backgroundColor={isLuckyHiring ? Colors.bgGreen50 : Colors.bgRed50} borderColor={isLuckyHiring ? Colors.borderGreen200 : Colors.borderRed200}>
                <StatusBox
                text={isLuckyHiring ? 'Recommended for Hiring' : 'Not Recommended for Hiring'}
                textColor={isLuckyHiring ? Colors.textGreen700 : Colors.textRed700}
                containerBorderColor={isLuckyHiring ? Colors.borderGreen300 : Colors.borderRed300}
                containerColor={isLuckyHiring ? Colors.bgGreen100 : Colors.bgRed100}
                showIcon={false}
                containerStyle={{ padding:ms(10),marginHorizontal:ms(10) }}
                />
                <Para text={isLuckyHiring ? 'Congratulations. The candidate’s energy is highly compatible with your business. They align with your brand, workspace, and leadership style, making them an excellent choice for a senior role. To finalize onboarding, we recommend selecting a lucky joining date tailored to their destiny and psychic numbers for maximum success.' : 'The candidate does not meet the minimum compatibility score of 75%. Misalignments may create energy imbalance, communication issues, or challenges in adapting to your brand and workspace. For senior roles, we recommend hiring individuals whose energies are aligned with your business foundation for long-term growth and harmony.'} style={{textAlign:'justify',color:isLuckyHiring ? Colors.textGreen700 : Colors.textRed700}}/>        
            </CommonBox> 

             {/* Hiring Details */}
            <CommonBox heading={"Business & Employee Details"} >
                <CommonCard backgroundColor={Colors.bgBlue50} textStyle={{color:Colors.textBlue800,fontWeight:'600'}} text={"Business Information"} containerStyle={{alignItems:"center"}}>
                    <View style={{alignItems:"center"}}>
                        <Para text={`Brand Name:`} style={styles.paraText}/>
                        <H2 text={brandName} style={styles.h2Text}/>
                        
                        <Para text={`Business Address:`} style={styles.paraText}/>
                        <H2 text={businessAddress} style={styles.h2Text}/>

                        <Para text={`Owner Date of Birth:`} style={styles.paraText}/>
                        <H2 text={ownerDob} style={styles.h2Text}/>
                    </View>
                </CommonCard>

                 {/* Employee Information */}
                <CommonCard backgroundColor={isLuckyHiring ? Colors.bgGreen50 : Colors.bgRed50} textStyle={{color:isLuckyHiring ? Colors.textGreen800 : Colors.textRed800,fontWeight:'600'}} text={"Employee Information"} containerStyle={{alignItems:"center"}}>
                    <View style={{alignItems:"center"}}>
                        <Para text={`Employee Date of Birth:`} style={{textAlign:'center',marginVertical: moderateScale(0),color:isLuckyHiring ? Colors.textGreen700 : Colors.textRed700,fontWeight:'500',marginTop:ms(10)}}/>
                        <H2 text={empDob} style={{color:isLuckyHiring ? Colors.textGreen700 : Colors.textRed700,fontWeight:'700',textAlign:"center",fontSize:ms(14)}}/>
                        
                        <StatusBox
                            text={isLuckyHiring ? 'Can be Hired' : 'Not Recommended'}
                            textColor={isLuckyHiring ? Colors.textGreen700 : Colors.textRed700}
                            containerBorderColor={isLuckyHiring ? Colors.borderGreen300 : Colors.borderRed300}
                            containerColor={isLuckyHiring ? Colors.bgGreen100 : Colors.bgRed100}
                            showIcon={false}
                            textStyle={{fontSize:ms(14)}}
                            containerStyle={{ padding:ms(10), }}
                            />
                    </View>
                </CommonCard>
            </CommonBox>
             {/* Note Section */}
            <Warning text=" This analysis provides numerological insights to guide hiring decisions." />    

            {/* Recommendation Card */}
            {/* <View
                style={[
                    styles.card,
                    isLuckyHiring ? styles.greenCard : styles.redCard,
                ]}
            >
                <View style={styles.recommendationBox}>
                    <Text
                        style={[
                            styles.recommendationText,
                            isLuckyHiring ? styles.greenText : styles.redText,
                        ]}
                    >
                        {isLuckyHiring ? 'Recommended for Hiring' : 'Not Recommended for Hiring'}
                    </Text>
                </View>

                <Text
                    style={[
                        styles.description,
                        isLuckyHiring ? styles.greenText : styles.redText,
                    ]}
                >
                    {isLuckyHiring
                        ? "Congratulations! The candidate’s energy aligns with your business. They're an excellent choice for a senior role. For maximum success, choose a lucky joining date aligned with their destiny and psychic numbers."
                        : "The candidate doesn’t meet the minimum compatibility score. Misalignments may cause communication or adaptation issues. For senior roles, consider someone whose energy aligns better with your brand for long-term harmony."}
                </Text>
            </View> */}

            {/* Business & Employee Details */}
            {/* <H2 text="Business & Employee Details" style={{ marginVertical: ms(10) }} />
            <View style={styles.card}>
               
                <View style={[styles.infoBox, { backgroundColor: '#E0F2FE' }]}>
                    <Text style={[styles.infoHeader, { color: '#075985' }]}>
                        Business Information
                    </Text>
                    <Text style={styles.label}>Brand Name</Text>
                    <Text style={styles.value}>{brandName}</Text>

                    <Text style={styles.label}>Business Address</Text>
                    <Text style={styles.value}>{businessAddress || 'N/A'}</Text>

                    <Text style={styles.label}>Owner DOB</Text>
                    <Text style={styles.value}>{ownerDob}</Text>
                </View>

                <View style={[styles.infoBox, { backgroundColor: '#DCFCE7' }]}>
                    <Text style={[styles.infoHeader, { color: '#166534' }]}>
                        Employee Information
                    </Text>
                    <Text style={styles.label}>Employee DOB</Text>
                    <Text style={styles.value}>{empDob}</Text>

                    <View
                        style={[
                            styles.statusTag,
                            isLuckyHiring ? styles.greenTag : styles.redTag,
                        ]}
                    >
                        <Text
                            style={[
                                styles.statusText,
                                isLuckyHiring ? styles.greenTextDark : styles.redTextDark,
                            ]}
                        >
                            {isLuckyHiring ? 'Can be Hired' : 'Not Recommended'}
                        </Text>
                    </View>
                </View>
            </View> */}

           
        </Wrapper>
    );
}

export default HiringResults

const styles = StyleSheet.create({
    headerCard: {
        backgroundColor: 'white',
        borderRadius: ms(5),
        elevation: 5,
        marginBottom: ms(15),
    },
    gradient: { borderRadius: ms(5), paddingVertical: ms(15), paddingHorizontal: ms(15) },
    headerText: {
        color: 'white',
        fontSize: fs.m,
        textAlign: 'justify',
        lineHeight: ms(22),
        fontWeight: '500',
    },
    subHeaderText: {
        color: 'white',
        fontSize: fs.m,
        textAlign: 'justify',
        lineHeight: ms(22),
        fontWeight: '500',
        marginTop: ms(5),
    },
    highlight: { color: 'rgba(9, 255, 0, 1)', fontWeight: '600' },
    container: {
        padding: moderateScale(16),
        backgroundColor: '#FFFFFF',
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: moderateScale(20),
    },
    message: {
        fontSize: moderateScale(14),
        color: '#374151',
        textAlign: 'center',
        marginBottom: moderateScale(12),
    },
    primaryButton: {
        backgroundColor: '#2563EB',
        paddingVertical: moderateScale(10),
        paddingHorizontal: moderateScale(20),
        borderRadius: moderateScale(8),
    },
    buttonText: {
        color: '#FFF',
        fontSize: moderateScale(14),
        fontWeight: '600',
    },
    title: {
        textAlign: 'center',
        fontSize: moderateScale(16),
        color: '#111827',
        marginBottom: moderateScale(16),
    },
    bold: {
        fontWeight: '700',
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: moderateScale(10),
        padding: moderateScale(14),
        marginBottom: moderateScale(16),
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    greenCard: {
        backgroundColor: '#ECFDF5',
        borderColor: '#A7F3D0',
    },
    redCard: {
        backgroundColor: '#FEF2F2',
        borderColor: '#FECACA',
    },
    recommendationBox: {
        alignSelf: 'center',
        paddingVertical: moderateScale(8),
        paddingHorizontal: moderateScale(16),
        borderRadius: moderateScale(20),
        borderWidth: 1,
        marginBottom: moderateScale(8),
    },
    recommendationText: {
        fontSize: moderateScale(14),
        fontWeight: '600',
    },
    greenText: {
        color: '#15803D',
        borderColor: '#86EFAC',
    },
    redText: {
        color: '#B91C1C',
        borderColor: '#FCA5A5',
    },
    description: {
        fontSize: fs.m,
        lineHeight: moderateScale(25),
        textAlign: 'justify',
        fontWeight: 400
    },
    sectionTitle: {
        fontSize: moderateScale(15),
        fontWeight: '600',
        color: '#1E3A8A',
        textAlign: 'center',
        marginBottom: moderateScale(10),
    },
    infoBox: {
        borderRadius: moderateScale(8),
        padding: moderateScale(12),
        marginBottom: moderateScale(14),
        borderWidth: 1,
        borderColor: '#CBD5E1',
    },
    infoHeader: {
        fontSize: moderateScale(14),
        fontWeight: '700',
        marginBottom: moderateScale(8),
        textAlign: 'center',
    },
    label: {
        fontSize: moderateScale(12),
        color: '#4B5563',
        textAlign: 'center',
    },
    value: {
        fontSize: moderateScale(13),
        fontWeight: '600',
        color: '#111827',
        textAlign: 'center',
        marginBottom: moderateScale(6),
    },
    statusTag: {
        alignSelf: 'center',
        borderRadius: moderateScale(20),
        paddingVertical: moderateScale(4),
        paddingHorizontal: moderateScale(12),
        marginTop: moderateScale(8),
    },
    greenTag: {
        backgroundColor: '#BBF7D0',
    },
    redTag: {
        backgroundColor: '#FECACA',
    },
    statusText: {
        fontSize: moderateScale(12),
        fontWeight: '600',
    },
    greenTextDark: {
        color: '#166534',
    },
    redTextDark: {
        color: '#991B1B',
    },
    noteCard: {
        backgroundColor: '#FEF3C7',
        borderColor: '#FCD34D',
    },
    noteText: {
        color: '#92400E',
        fontSize: moderateScale(12),
        lineHeight: moderateScale(18),
    },
    paraText: {
       textAlign:'center',marginVertical: moderateScale(0),color:Colors.textBlue600,fontWeight:'600',marginTop:ms(10)
    },
    h2Text:{
        color:Colors.textBlue800,fontWeight:'700',textAlign:"center",fontSize:ms(14)
    }
});