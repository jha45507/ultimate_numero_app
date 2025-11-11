import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ms, scale } from 'react-native-size-matters';
import Wrapper from '../../../Wrapper';
import { H2, Para } from '../../../../common/TestTag';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import { Circle } from '../../../../common/input';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import LinearGradient from 'react-native-linear-gradient';
import Icon from '../../../../common/icons';

const Result = ({ route }) => {
    const {
        boy = {},
        girl = {},
        compatibilityWeightage = {},
        totalWeightage = 0,
    } = route.params.data || {};

    const {
        name: boyName = "",
        dob: boyDateOfBirth = "",
        psychicNumber: boyPsychicNumber = 0,
        destinyNumber: boyDestinyNumber = 0,
        nameNumber: boyNameNumber = 0,
    } = boy;

    const {
        name: girlName = "",
        dob: girlDateOfBirth = "",
        psychicNumber: girlPsychicNumber = 0,
        destinyNumber: girlDestinyNumber = 0,
        nameNumber: girlNameNumber = 0,
    } = girl;

    const {
        psychicNumber: psychicCompatibility = 0,
        destinyNumber: destinyCompatibility = 0,
        nameNumber: nameCompatibility = 0,
    } = compatibilityWeightage;

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        });
    };

    const compatibilityPercentage = totalWeightage;
    const isCompatible = totalWeightage >= 60;
    const compatibilityLevel = isCompatible ? "Perfect" : "Not Compatible";

    const getCompatibilityAnalysis = () => {
        const analysis = {
            strengths: [],
            challenges: [],
            recommendations: [],
        };

        if (psychicCompatibility > 0) {
            analysis.strengths.push(
                `Strong psychic number compatibility (${psychicCompatibility}% match)`
            );
        } else {
            analysis.challenges.push(
                "Different psychic numbers may require understanding of each other's inner nature"
            );
        }

        if (destinyCompatibility > 0) {
            analysis.strengths.push(
                `Excellent destiny number alignment (${destinyCompatibility}% match)`
            );
        } else {
            analysis.challenges.push(
                "Different life paths may need mutual support and compromise"
            );
        }

        if (nameCompatibility > 0) {
            analysis.strengths.push(
                `Great name number harmony (${nameCompatibility}% match)`
            );
        } else {
            analysis.challenges.push(
                "Name numbers don't align - focus on building understanding through communication"
            );
        }

        if (isCompatible) {
            analysis.recommendations.push(
                "Your strong compatibility suggests a harmonious relationship ahead"
            );
            analysis.recommendations.push(
                "Focus on your natural strengths and maintain open communication"
            );
            analysis.recommendations.push(
                "Consider marriage dates that align with both your numerological profiles"
            );
        } else {
            analysis.recommendations.push(
                "While compatibility is challenging, love and understanding can overcome differences"
            );
            analysis.recommendations.push(
                "Focus on building strong communication and mutual respect"
            );
            analysis.recommendations.push(
                "Consider consulting for personalized guidance on strengthening your bond"
            );
        }

        return analysis;
    };

    const analysis = getCompatibilityAnalysis();

    return (
        <Wrapper>
            <LinearGradient
                colors={[Colors.primary, Colors.secondary]}
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.gradient}
            >
                <Text style={styles.headerText}>
                    Compatibility analysis between{" "}
                    <Text style={styles.highlight}>{boyName} <Text style={styles.headerText}>and</Text> {girlName}{' '}</Text>
                    Based on numerological analysis of names and birth dates
                </Text>
            </LinearGradient>

            {/* Overall Compatibility */}
            <H2 text="Overall Compatibility" style={{ marginVertical: ms(15) }} />

            <View style={{ backgroundColor: 'white', elevation: 4, padding: ms(20), borderRadius: ms(10) }}>
                <View
                    style={{
                        backgroundColor: isCompatible ? "#dcfce7" : "#fee2e2",
                        borderWidth: 1,
                        borderColor: isCompatible ? "#86efac" : "#fca5a5",
                        borderRadius: 50,
                        paddingVertical: scale(8),
                        paddingHorizontal: scale(16),
                    }}
                >
                    <Text
                        style={{
                            color: isCompatible ? "#15803d" : "#b91c1c",
                            fontSize: fs.m,
                            fontWeight: "600",
                        }}
                    >
                        {compatibilityLevel}
                    </Text>
                </View>

                <Text
                    style={{
                        fontSize: scale(12),
                        color: "#555",
                        textAlign: "center",
                        marginTop: scale(8),
                    }}
                >
                    {isCompatible
                        ? "Congratulations! Your compatibility score is above 60%"
                        : "Your compatibility score is below 60%, indicating challenges that can be worked through"}
                </Text>
            </View>

            {/* Individual Profiles */}
            <H2 text="Individual Numerological Profiles" style={{ marginVertical: ms(15) }} />
            {/* Boy Profile */}
            <View
                style={{
                    // flex: 1,
                    backgroundColor: "#eff6ff",
                    borderWidth: 1,
                    borderColor: "#bfdbfe",
                    borderRadius: scale(10),
                    padding: scale(10),
                    elevation: 4,
                }}
            >

                <Text style={{ color: "#1e3a8a", fontWeight: "600", marginBottom: 8, textAlign: 'center', fontSize: fs.m }}> {boyName} </Text>
                <View style={{ flexDirection: "row", justifyContent: "space-evenly", alignItems: 'center' }}>
                    <View>
                        <Circle num={boyPsychicNumber} />
                        <Para text="Psychic" style={{ textAlign: 'center' }} />
                    </View>
                    <View>
                        <Circle num={boyDestinyNumber} />
                        <Para text="Destiny" style={{ textAlign: 'center' }} />
                    </View>
                    <View>
                        <Circle num={boyNameNumber} />
                        <Para text="Name" style={{ textAlign: 'center' }} />
                    </View>
                </View>
                <Text style={{ fontSize: fs.sm, color: "#1d4ed8", marginTop: 6, textAlign: 'center' }}>
                    Born: {formatDate(boyDateOfBirth)}
                </Text>
            </View>

            {/* Girl Profile */}
            <View
                style={{
                    flex: 1,
                    backgroundColor: "#fce7f3",
                    borderWidth: 1,
                    borderColor: "#f9a8d4",
                    borderRadius: scale(10),
                    padding: scale(10),
                    // marginLeft: scale(6),
                    // alignItems: "center",
                    elevation: 4,
                    marginTop: ms(20)
                }}
            >
                <Text style={{ color: "#9d174d", fontWeight: "600", marginBottom: 8, textAlign: 'center', fontSize: fs.m }}> {girlName} </Text>
                <View style={{ flexDirection: "row", justifyContent: "space-evenly", alignItems: 'center' }}>
                    <View>
                        <Circle num={girlPsychicNumber} />
                        <Para text="Psychic" style={{ textAlign: 'center' }} />
                    </View>
                    <View>
                        <Circle num={girlDestinyNumber} />
                        <Para text="Destiny" style={{ textAlign: 'center' }} />
                    </View>
                    <View>
                        <Circle num={girlNameNumber} />
                        <Para text="Name" style={{ textAlign: 'center' }} />
                    </View>
                </View>
                <Text style={{ fontSize: fs.sm, color: "#be185d", marginTop: 6, textAlign: 'center' }}>
                    Born: {formatDate(girlDateOfBirth)}
                </Text>
            </View>

            {/* Strengths & Challenges */}
            {/* Strengths */}
            <H2 text="Relationship Strengths" style={{ marginVertical: ms(15) }} />
            <View style={{ backgroundColor: "#f0fdf4", borderColor: "#86efac", elevation: 4, padding: ms(10), borderRadius: ms(10) }}>
                {analysis.strengths.length > 0 ? (
                    analysis.strengths.map((item, idx) => (
                        <View key={idx} style={{ flexDirection: 'row', alignItems: 'baseline' }}>
                            <Text style={{ color: "#166534", fontSize: fs.sl, marginRight: ms(10) }}>✓</Text>
                            <Para text={item} />
                        </View>
                    ))
                ) : (
                    <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
                        <Text style={{ color: "#166534", fontSize: fs.sl, marginRight: ms(10) }}>✓</Text>
                        <Para text="Your love and commitment are your greatest strengths" />
                    </View>
                )}
            </View>

            {/* Challenges */}
            <H2 text="Areas to Work On" style={{ marginVertical: ms(15) }} />
            <View style={{ backgroundColor: "#fefce8", borderColor: "#fde68a", elevation: 4, padding: ms(10), borderRadius: ms(10) }}>
                {analysis.challenges.length > 0 ? (
                    analysis.challenges.map((item, idx) => (
                        <View key={idx} style={{ flexDirection: 'row', alignItems: 'baseline' }}>
                            <Icon color='red' name="dot-single" size={ms(20)} type="Entypo" />
                            <Para text={item} />
                        </View>
                    ))
                ) : (
                    <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
                        <Icon color='red' name="dot-single" size={ms(20)} type="Entypo" />
                        <Para text="Continue building strong communication and understanding" />
                    </View>

                )}
            </View>

            {/* Note */}
            <Warning text="This compatibility analysis is based on numerological principles derived from names and birth dates. True harmony depends on love, respect, and understanding." />
        </Wrapper>
    );
}

export default Result

const styles = StyleSheet.create({
    gradient: { borderRadius: ms(5), paddingVertical: ms(15), paddingHorizontal: ms(15) },
    headerText: { color: '#fff', fontSize: fs.m, textAlign: 'justify', lineHeight: ms(22), fontWeight: '500' },
    highlight: { color: '#3fff86ff', fontWeight: '700' },
})