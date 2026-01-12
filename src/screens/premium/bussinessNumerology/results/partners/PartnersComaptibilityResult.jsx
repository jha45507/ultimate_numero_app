import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../../../../Wrapper';
import { H2, H3, Para, Spara } from '../../../../../common/TestTag';
import { Circle } from '../../../../../common/input';
import { moderateScale, ms, scale } from 'react-native-size-matters';
import { Warning } from '../../../../../common/UsingChaldeanSystemDisclaimer';
import { fs } from '../../../../../common/fontSize';
import GradientInfoBox from '../../../../../common/gradientInfoBox';
import CommonBox from '../../../../../common/commonBox';
import CommonCard from '../../../../../common/commonCard';
import StatusBox from '../../../../../common/statusBox';
import { Colors } from '../../../../../common/color';
import { ColorSpace } from 'react-native-reanimated';

const PartnersComaptibilityResult = ({ route }) => {
    const data = route.params.data || {};
    const {
        partner1,
        partner2,
        isHighlyCompatible,
        nameNumberCompatibility,
        psychicNumberCompatibility,
        destinyNumberCompatibility,
    } = data;

    const formatDate = (dateString) => {
        if (!dateString) return '—';
        const parsed = new Date(dateString);
        if (Number.isNaN(parsed.getTime())) return dateString;
        return parsed.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const summaryMessage = isHighlyCompatible
        ? `${partner1.name} and ${partner2.name} exhibit outstanding compatibility for a thriving business alliance.`
        : `${partner1.name} and ${partner2.name} can build a successful partnership by nurturing alignment intentionally.`;

    return (
        <Wrapper>
            <CommonBox heading={"Compatibility Overview"} containerStyle={{alignItems:'center'}}>
                {/*Partner1 Profile */}
                <StatusBox
                        text={isHighlyCompatible ? 'Highly Compatible' : 'Not Compatible'}
                        textColor={isHighlyCompatible ? Colors.textGreen700 : Colors.textYellow500}
                        containerBorderColor={isHighlyCompatible ? Colors.borderGreen300 : Colors.borderYellow200}
                        containerColor={isHighlyCompatible ? Colors.bgGreen100 : Colors.bgYellow100}
                        showIcon={false}
                
                        containerStyle={{ padding:ms(5),paddingHorizontal:ms(20),marginHorizontal: ms(0) }}
                    />
                <Para text={summaryMessage} style={{textAlign:'center',fontSize: scale(10),}}/>
                <CommonCard text={partner1.name} textStyle={{textAlign:"center"}} backgroundColor={Colors.bgBlue50} >
                    <Para style={{color:Colors.textBlue600,textAlign:'center',}} text={`Born: ${formatDate(partner1.dateOfBirth)}`}/>  
                    {/* CIRCLE BOXES */}
                    <View style={styles.circleRow}>
                        <Circle num={partner1.nameNumber} title="Name Number" />
                        <Circle num={partner1.psychicNumber} title="Psychic Number" />
                        <Circle num={partner1.destinyNumber} title="Destiny Number" />
                    </View>
                    
                </CommonCard>

                {/* Partner1 Profile */}
                <CommonCard text={partner2.name} textStyle={{textAlign:"center",color:Colors.textRed700}} backgroundColor={Colors.bgRed50} >
                    <Para style={{color:Colors.textRed700,textAlign:'center',}} text={`Born: ${formatDate(partner2.dateOfBirth)}`}/>  
                    {/* CIRCLE BOXES */}
                    <View style={styles.circleRow}>
                        <Circle num={partner2.nameNumber} title="Name Number" />
                        <Circle num={partner2.psychicNumber} title="Psychic Number" />
                        <Circle num={partner2.destinyNumber} title="Destiny Number" />
                    </View>
                </CommonCard>
            </CommonBox>

            <CommonBox heading={"Number Alignment insights"}>
                {/* Name Number */}
                <CommonCard text={'Name Numbers'} textStyle={{textAlign:"center"}}  backgroundColor={nameNumberCompatibility ? Colors.bgGreen50 : Colors.bgYellow50}>
                     <Para style={{textAlign:'center',fontWeight:'500'}} text={`${partner1.name.split(' ')[0]}: ${partner1?.nameNumber} | ${partner2.name.split(' ')[0]}: ${partner2?.nameNumber}`}/>
                     <StatusBox
                        text={nameNumberCompatibility ? 'Aligned' : 'Not Aligned'}
                        textColor={Colors.black}
                        containerColor={Colors.white}
                        containerBorderColor={Colors.borderGray200}
                        showIcon={false}
                        textStyle={{fontSize:ms(14)}}
                        containerStyle={{ padding:ms(5),paddingHorizontal:ms(0),marginHorizontal: ms(100),marginTop: ms(0),}}
                     />
                     <Para  style={{textAlign:'center',fontWeight:'500'}} text={nameNumberCompatibility ? `Name Number vibrate nicely with each other.` : `Name Number does not vibrate nicely, suggesting potential challenges.`}/>
                </CommonCard>
                {/* Psychic Number */}
                 <CommonCard text={'Psychic Numbers'} textStyle={{textAlign:"center"}}  backgroundColor={psychicNumberCompatibility ? Colors.bgGreen50 : Colors.bgYellow50}>
                     <Para style={{textAlign:'center',fontWeight:'500'}} text={`${partner1.name.split(' ')[0]}: ${partner1?.psychicNumber} | ${partner2.name.split(' ')[0]}: ${partner2?.psychicNumber}`}/>
                     <StatusBox
                        text={psychicNumberCompatibility ? 'Aligned' : 'Not Aligned'}
                        textColor={Colors.black}
                        containerColor={Colors.white}
                        containerBorderColor={Colors.borderGray200}
                        showIcon={false}
                        textStyle={{fontSize:ms(14)}}
                        containerStyle={{ padding:ms(5),paddingHorizontal:ms(0),marginHorizontal: ms(90),marginTop: ms(0),}}
                     />
                     <Para  style={{textAlign:'center',fontWeight:'500'}} text={psychicNumberCompatibility ? `Psychic Number vibrate nicely with each other.` : `Psychic Number show a lack of alignment, suggesting potential challenges.`}/>
                </CommonCard>

                {/* Destiny Number */}
                <CommonCard text={'Destiny Numbers'} textStyle={{textAlign:"center"}}  backgroundColor={destinyNumberCompatibility ? Colors.bgGreen50 : Colors.bgYellow50}>
                     <Para style={{textAlign:'center',fontWeight:'500'}} text={`${partner1.name.split(' ')[0]}: ${partner1?.destinyNumber} | ${partner2.name.split(' ')[0]}: ${partner2?.destinyNumber}`}/>
                     <StatusBox
                        text={destinyNumberCompatibility ? 'Aligned' : 'Not Aligned'}
                        textColor={Colors.black}
                        containerColor={Colors.white}
                        containerBorderColor={Colors.borderGray200}
                        showIcon={false}
                        textStyle={{fontSize:ms(14)}}
                        containerStyle={{ padding:ms(5),paddingHorizontal:ms(0),marginHorizontal: ms(90),marginTop: ms(0),}}
                     />
                     <Para  style={{textAlign:'center',fontWeight:'500'}} text={destinyNumberCompatibility ? `Destiny Number vibrate nicely with each other. So, they will have strong long term relationship.` : `Destiny Number show a lack of alignment, suggesting potential challenges.`}/>
                </CommonCard>

            </CommonBox>
            {/* Note Section */}
            <Warning text=" Numerology uncovers energetic alignment, while long-term success still hinges on trust, shared vision, and consistent execution." />
            {/* Header Section */}
            {/* <View style={styles.card}>
                <H2 text="Compatibility Overview" />
                <View style={{ backgroundColor: 'white', elevation: 4, paddingHorizontal: ms(10), marginVertical: ms(15), borderRadius: ms(5) }}>
                    <Para text={summaryMessage} />
                </View>
                
                <View style={styles.partnerRow}>
                  
                    <View style={[styles.partnerBox, { backgroundColor: '#EFF6FF' }]}>
                        <Text style={[styles.partnerName, { color: '#1E3A8A' }]}>
                            {partner1.name}
                        </Text>
                        <Text style={[styles.partnerDate, { color: '#1E40AF' }]}>
                            Born: {formatDate(partner1.dateOfBirth)}
                        </Text>
                        <View style={styles.numberRow}>
                            <View>
                                <Circle num={partner2.nameNumber} />
                                <Para text="Name" />
                            </View>
                            <View>
                                <Circle num={partner2.psychicNumber} />
                                <Para text="Psychic" />
                            </View>
                            <View>
                                <Circle num={partner2.destinyNumber} />
                                <Para text="Destiny" />
                            </View>
                        </View>
                    </View>

                   
                    <View style={[styles.partnerBox, { backgroundColor: '#F3E8FF', marginTop: ms(20) }]}>
                        <Text style={[styles.partnerName, { color: '#6B21A8' }]}>
                            {partner2.name}
                        </Text>
                        <Text style={[styles.partnerDate, { color: '#7E22CE' }]}>
                            Born: {formatDate(partner2.dateOfBirth)}
                        </Text>
                        <View style={styles.numberRow}>
                            <View>
                                <Circle num={partner2.nameNumber} />
                                <Para text="Name" />
                            </View>
                            <View>
                                <Circle num={partner2.psychicNumber} />
                                <Para text="Psychic" />
                            </View>
                            <View>
                                <Circle num={partner2.destinyNumber} />
                                <Para text="Destiny" />
                            </View>
                        </View>
                    </View>
                </View>
            </View> */}

            {/* <View
                style={[
                    styles.statusBadge,
                    isHighlyCompatible ? styles.greenBadge : styles.yellowBadge,
                ]}
            >
                <Text
                    style={[
                        styles.statusText,
                        isHighlyCompatible ? styles.greenText : styles.yellowText,
                    ]}
                >
                    {isHighlyCompatible ? 'Highly Compatible' : 'Not Compatible'}
                </Text>
            </View> */}

            {/* Number Alignment Insights */}
            {/* <View style={styles.card}>
                <H2 text="Number Alignment Insights" />


                <View style={styles.insightRow}>
                    <InsightBox
                        title="Name Numbers"
                        aligned={nameNumberCompatibility}
                        p1={partner1}
                        p2={partner2}
                        attr="nameNumber"
                    />
                    <InsightBox
                        title="Psychic Numbers"
                        aligned={psychicNumberCompatibility}
                        p1={partner1}
                        p2={partner2}
                        attr="psychicNumber"
                    />
                    <InsightBox
                        title="Destiny Numbers"
                        aligned={destinyNumberCompatibility}
                        p1={partner1}
                        p2={partner2}
                        attr="destinyNumber"
                    />
                </View>
            </View> */}

            
        </Wrapper>
    );
}

// Component: Insight Box
const InsightBox = ({ title, aligned, p1, p2, attr }) => (
    <View
        style={[
            styles.insightBox,
            aligned ? styles.greenBox : styles.yellowBox,
        ]}
    >
        {/* <H3 text={title} /> */}
        <Text style={styles.insightTitle}>{title}</Text>

        <Text style={styles.insightValues}>
            {p1.name.split(' ')[0]}: {p1[attr]} | {p2.name.split(' ')[0]}: {p2[attr]}
        </Text>

        <Text style={styles.alignmentTag}>
            {aligned ? 'Aligned' : 'Not Aligned'}
        </Text>

        <Para text={aligned
            ? `${title} vibrate nicely with each other.`
            : `${title} show a lack of alignment, suggesting potential challenges.`} />
    </View>
);

export default PartnersComaptibilityResult

const styles = StyleSheet.create({
    container: {
        padding: moderateScale(16),
        backgroundColor: '#FFF',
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
        fontWeight: '600',
    },
    card: {
        // backgroundColor: '#FFF',
        // borderRadius: moderateScale(10),
        // padding: moderateScale(14),
        // marginBottom: moderateScale(16),
        // borderWidth: 1,
        // borderColor: '#E5E7EB',
    },
    heading: {
        fontSize: moderateScale(16),
        fontWeight: '700',
        color: '#111827',
        marginBottom: moderateScale(10),
        textAlign: 'center',
    },
    statusBadge: {
        alignSelf: 'center',
        borderRadius: moderateScale(20),
        paddingVertical: moderateScale(6),
        paddingHorizontal: moderateScale(14),
        borderWidth: 1,
        marginVertical: moderateScale(20),
    },
    greenBadge: {
        backgroundColor: '#DCFCE7',
        borderColor: '#86EFAC',
    },
    yellowBadge: {
        backgroundColor: '#FEF9C3',
        borderColor: '#FDE68A',
    },
    statusText: {
        fontWeight: '600',
    },
    greenText: { color: '#166534' },
    yellowText: { color: '#92400E' },
    summary: {
        fontSize: moderateScale(13),
        color: '#374151',
        textAlign: 'center',
        marginBottom: moderateScale(12),
    },
    partnerRow: {
        // flexDirection: 'row',
        // justifyContent: 'space-between',
        // gap: moderateScale(12),
    },
    partnerBox: {
        flex: 1,
        borderRadius: moderateScale(10),
        padding: moderateScale(10),
        borderWidth: 1,
        borderColor: '#CBD5E1',
    },
    partnerName: {
        fontWeight: '700',
        fontSize: fs.sl,
        textAlign: 'center',
    },
    partnerDate: {
        fontSize: fs.m,
        textAlign: 'center',
        marginBottom: moderateScale(6),
    },
    numberRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: moderateScale(10),
        marginTop: moderateScale(6),
    },
    circle: {
        width: moderateScale(50),
        height: moderateScale(50),
        borderRadius: 50,
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    circleNumber: {
        fontSize: moderateScale(14),
        fontWeight: '700',
    },
    circleTitle: {
        fontSize: moderateScale(10),
        color: '#374151',
        marginTop: moderateScale(2),
    },
    insightRow: {
        flexDirection: 'column',
        gap: moderateScale(10),
        marginTop: ms(15)
    },
    insightBox: {
        borderRadius: moderateScale(8),
        borderWidth: 1,
        padding: moderateScale(10),
        marginTop: ms(10)
    },
    greenBox: {
        backgroundColor: '#DCFCE7',
        borderColor: '#86EFAC',
    },
    yellowBox: {
        backgroundColor: '#FEF9C3',
        borderColor: '#FDE68A',
    },
    insightTitle: {
        fontSize: fs.sl,
        fontWeight: '500',
        textAlign: 'center',
        marginBottom: moderateScale(6),
    },
    insightValues: {
        textAlign: 'center',
        fontSize: fs.m,
        marginBottom: moderateScale(4),
        fontWeight: 400
    },
    alignmentTag: {
        textAlign: 'center',
        fontSize: fs.sm,
        fontWeight: '600',
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 20,
        alignSelf: 'center',
        paddingHorizontal: moderateScale(10),
        paddingVertical: moderateScale(3),
        marginBottom: moderateScale(6),
    },
    insightDescription: {
        fontSize: moderateScale(11),
        textAlign: 'center',
        color: '#374151',
    },
    noteCard: {
        backgroundColor: '#FEF3C7',
        borderColor: '#FCD34D',
    },
    noteText: {
        fontSize: moderateScale(12),
        color: '#92400E',
        lineHeight: moderateScale(18),
    },
    bold: { fontWeight: '700' },
    circleRow: {
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: moderateScale(10),
            },
             textContainer: {
            flex: 0,
            paddingHorizontal: moderateScale(6),
        
          },
          title: {
           color: Colors.black,
           fontSize: fs.sm,
           fontWeight: '700',
          },
          subtitle: {
            marginTop: moderateScale(2),
            color: Colors.text,
            fontSize: fs.s,
            fontWeight: '400',
          },
          leftIcon: {
            width: moderateScale(46),
            height: moderateScale(46),
            borderRadius: moderateScale(23),
            alignItems: 'center',
            justifyContent: 'center',
          },
          leftText: {
            //color: Colors.white,
            fontSize: moderateScale(18),
            fontWeight: '800',
          },
});