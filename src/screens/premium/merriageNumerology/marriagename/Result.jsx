import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Wrapper from '../../../Wrapper';
import { H2, Para } from '../../../../common/TestTag';
import { ms } from 'react-native-size-matters';
import { Button, Circle } from '../../../../common/input';
import { Colors } from '../../../../common/color';
import LinearGradient from 'react-native-linear-gradient';
import { fs } from '../../../../common/fontSize';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import GradientInfoBox from '../../../../common/gradientInfoBox';
import CommonBox from '../../../../common/commonBox';
import StatusBox from '../../../../common/statusBox';
import GradientButton from '../../../../common/gradientBtn';

const Result = ({ route,navigation }) => {
    const {
        husband = {},
        wife = {},
        isCompatible = false,
        isProposedNameCompatible = false,
        proposedMarriedName = {}
    } = route.params.data || {};

    return (
        <Wrapper>
            {/* <LinearGradient
                colors={[Colors.primary, Colors.secondary]}
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.gradient}
            >
                <Text style={styles.headerText}>
                    <Text style={styles.highlight}>{husband.name} <Text style={styles.headerText}>and</Text> {wife.name}{' '}</Text>
                    Based on numerological harmony between both partners for choosing the ideal married name
                </Text>
            </LinearGradient> */}

            <GradientInfoBox
              highlightText={husband.name}
              text={`Name compatibility analysis for`}
              text2={"and"}
              highlightText2={wife.name}
            />           
            <Para text={"Based on numerological harmony between both partners for choosing the ideal married name"} style={{textAlign:'center'}}/>

            {/* Current Name Compatibility Analysis */}
            <CommonBox heading={"Current Name Compatibility Analysis"} backgroundColor={isCompatible ? Colors.bgGreen50 : Colors.bgRed50} borderColor={isCompatible ? Colors.borderGreen200 : Colors.borderRed200}>
                  <H2 text={`Current Wife's Name: ${wife.name}`} style={{color:Colors.labelColor,textAlign:'center'}}/>

                   <Circle num={wife.nameNumber} title="Current Name Number" />
                   <StatusBox
                        text={isCompatible ? 'Current Name is Compatible' : 'Current Name is Not Compatible'}
                        textColor={isCompatible ? Colors.textGreen700 : Colors.textRed700}
                        containerBorderColor={
                        isCompatible ? Colors.borderGreen300 : Colors.borderRed300
                        }
                        containerColor={isCompatible ? Colors.bgGreen100 : Colors.bgRed100}
                        showIcon={false}
                        containerStyle={{marginHorizontal: ms(0),padding: ms(10),}}
                    />
            </CommonBox>

            {/* Proposed Married Name Analysis */}
            {proposedMarriedName.name && (
             <CommonBox heading={"Proposed Married Name Analysis"} backgroundColor={isProposedNameCompatible ? Colors.bgGreen50 : Colors.bgRed50} borderColor={isProposedNameCompatible ? Colors.borderGreen200 : Colors.borderRed200}>
                  <H2 text={`Proposed Married Name: ${proposedMarriedName.name}`} style={{color:Colors.labelColor,textAlign:'center'}}/>

                   <Circle num={proposedMarriedName.nameNumber} title="Proposed Name Number" />
                   <StatusBox
                        text={isProposedNameCompatible ? 'Proposed Name is Compatible' : 'Proposed Name is Not Compatible'}
                        textColor={isProposedNameCompatible ? Colors.textGreen700 : Colors.textRed700}
                        containerBorderColor={
                        isProposedNameCompatible ? Colors.borderGreen300 : Colors.borderRed300
                        }
                        containerColor={isProposedNameCompatible ? Colors.bgGreen100 : Colors.bgRed100}
                        showIcon={false}
                        containerStyle={{marginHorizontal: ms(0),padding: ms(10),}}

                    />
             </CommonBox>
            )}

            <CommonBox backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300}>
                <Para style={{textAlign:'center',fontSize:ms(14)}} text="Want to correct or improve your name for better compatibility? Use our Name Correction tool!" />
                <Button text="Go to Name Correction" onPress={() => navigation.navigate('NameCorrectionInput')} />
            </CommonBox>
            

            {/* Note Section */}
            <Warning  text={` This analysis is based on numerological principles for name compatibility in marriage.\n\nWhile numerology can provide valuable guidance for choosing an auspicious name, the most important factors in a successful marriage are love, understanding, respect, and commitment between partners.`} />
            
            {/* Current Name Compatibility */}
            {/* <H2 text="Current Name Compatibility Analysis" style={{ marginVertical: ms(15) }} />
            <View style={[styles.card, isCompatible ? styles.greenCard : styles.redCard,]}>
                <View style={styles.nameBox}>
                    <Text style={styles.nameHeading}>Current Wife's Name: {wife.name}</Text>
                    <View style={styles.circleContainer}>
                        <Circle num={wife.nameNumber} />
                        <Para text="Current Name Number" style={styles.paraCenter} />
                    </View>
                </View>

                <View
                    style={[
                        styles.statusPill,
                        isCompatible ? styles.greenPill : styles.redPill,
                    ]}
                >
                    <Text
                        style={[
                            styles.pillText,
                            isCompatible ? styles.greenText : styles.redText,
                        ]}
                    >
                        {isCompatible
                            ? 'Current Name is Compatible'
                            : 'Current Name is Not Compatible'}
                    </Text>
                </View>

                <Para
                    text={
                        isCompatible
                            ? `Great! ${wife.name} with name number ${wife.nameNumber} is compatible for marriage.`
                            : `The current name ${wife.name} with name number ${wife.nameNumber} is not compatible for marriage.`
                    }
                    style={[
                        styles.description,
                        isCompatible ? styles.greenText : styles.redText,
                    ]}
                />
            </View> */}

            {/* Proposed Married Name Analysis */}
            {/* {proposedMarriedName.name && (
                <View>
                    <H2 text="Proposed Married Name Analysis" style={{ marginVertical: ms(15) }} />

                    <View
                        style={[
                            styles.card,
                            isProposedNameCompatible ? styles.greenCard : styles.redCard,
                        ]}
                    >
                        <View style={styles.nameBox}>
                            <Text style={styles.nameHeading}>
                                Proposed Married Name: {proposedMarriedName.name}
                            </Text>
                            <View style={styles.circleContainer}>
                                <Circle num={proposedMarriedName.nameNumber} />
                                <Para text="Proposed Name Number" style={styles.paraCenter} />
                            </View>
                        </View>

                        <View
                            style={[
                                styles.statusPill,
                                isProposedNameCompatible ? styles.greenPill : styles.redPill,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.pillText,
                                    isProposedNameCompatible ? styles.greenText : styles.redText,
                                ]}
                            >
                                {isProposedNameCompatible
                                    ? 'Proposed Name is Compatible'
                                    : 'Proposed Name is Not Compatible'}
                            </Text>
                        </View>

                        <Para
                            text={
                                isProposedNameCompatible
                                    ? `Excellent! ${proposedMarriedName.name} with name number ${proposedMarriedName.nameNumber} is compatible for marriage.`
                                    : `The proposed name ${proposedMarriedName.name} with name number ${proposedMarriedName.nameNumber} is not compatible for marriage.`
                            }
                            style={[
                                styles.description,
                                isProposedNameCompatible ? styles.greenText : styles.redText,
                            ]}
                        />
                    </View>
                </View>
            )} */}

            {/* Name Correction Section */}
            {/* <View style={[styles.card, styles.blueCard, { marginTop: ms(15) }]}>
                <Para text="Want to correct or improve your name for better compatibility? Use our Name Correction tool!" />
                <Button text="Go to Name Correction" onPress={() => navigation.navigate('NameCorrection')} />
            </View> */}

            
        </Wrapper>
    );
}

export default Result

const styles = StyleSheet.create({
    gradient: { borderRadius: ms(5), paddingVertical: ms(15), paddingHorizontal: ms(15) },
    headerText: { color: '#fff', fontSize: fs.m, textAlign: 'justify', lineHeight: ms(22), fontWeight: '500' },
    highlight: { color: '#3fff86ff', fontWeight: '700' },
    centered: { alignItems: 'center', justifyContent: 'center', flex: 1, padding: ms(20) },
    enterButton: {
        backgroundColor: Colors.primary,
        paddingVertical: ms(10),
        paddingHorizontal: ms(20),
        borderRadius: ms(8),
        marginTop: ms(10),
    },
    enterButtonText: { color: '#fff', fontWeight: '600' },
    header: { alignItems: 'center', marginBottom: ms(15), paddingHorizontal: ms(10) },
    headerNames: { fontSize: ms(16), fontWeight: '600', marginTop: ms(4) },
    husbandName: { color: '#2563eb', fontWeight: '700' },
    wifeName: { color: '#db2777', fontWeight: '700' },
    subHeader: { color: '#475569', fontSize: ms(13), marginTop: ms(4), textAlign: 'center' },
    card: {
        backgroundColor: '#fff',
        padding: ms(12),
        borderRadius: ms(10),
        borderWidth: 1,
        elevation: 4,
    },
    sectionTitle: { marginBottom: ms(10) },
    nameBox: { alignItems: 'center', marginBottom: ms(10) },
    nameHeading: { fontSize: ms(15), fontWeight: '600', color: '#1e293b', marginBottom: ms(6) },
    circleContainer: { alignItems: 'center', justifyContent: 'center', marginBottom: ms(10) },
    statusPill: {
        alignSelf: 'center',
        borderWidth: 1,
        borderRadius: 999,
        paddingHorizontal: ms(16),
        paddingVertical: ms(6),
    },
    pillText: { fontWeight: '600', fontSize: ms(14) },
    description: { textAlign: 'center', marginTop: ms(10), fontSize: ms(13), lineHeight: ms(18) },
    greenCard: { backgroundColor: '#ecfdf5', borderColor: '#bbf7d0' },
    redCard: { backgroundColor: '#fff1f2', borderColor: '#fecaca' },
    blueCard: { backgroundColor: '#eff6ff', borderColor: '#bfdbfe' },
    noteCard: { backgroundColor: '#fef3c7', borderColor: '#fde68a' },
    greenPill: { backgroundColor: '#dcfce7', borderColor: '#bbf7d0' },
    redPill: { backgroundColor: '#fee2e2', borderColor: '#fecaca' },
    greenText: { color: '#065f46' },
    redText: { color: '#7f1d1d' },
    centerText: { textAlign: 'center' },
    correctionButton: {
        backgroundColor: '#2563eb',
        paddingVertical: ms(10),
        paddingHorizontal: ms(20),
        borderRadius: ms(8),
        alignSelf: 'center',
        marginTop: ms(10),
    },
    correctionButtonText: { color: '#fff', fontWeight: '600' },
    noteRow: { flexDirection: 'row', alignItems: 'flex-start' },
    noteIcon: { fontSize: ms(22), marginRight: ms(10) },
    noteTextBox: { flex: 1 },
    noteTitle: { color: '#92400e', fontSize: ms(13), marginBottom: ms(4) },
    notePara: { color: '#92400e', fontSize: ms(13), lineHeight: ms(18) },
});