import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Wrapper from "../../../Wrapper";
import { Button, PremiumText } from "../../../../common/input";
import { Number_Input } from "../../../../common/Number_Input";
import { moderateScale, ms } from "react-native-size-matters";
import axios from "axios";
import { API } from "@env";
import { userToken } from "../../../../utils/userToken";
import { H2, Para } from "../../../../common/TestTag";
import { Information } from "../../../../common/UsingChaldeanSystemDisclaimer";

const Launch = ({ navigation }) => {
    const [launchDate, setLaunchDate] = useState("");
    const [error, setError] = useState("");

    const [partnersDob, setPartnersDob] = useState([{ dateOfBirth: "" }]);
    const [error1, setError1] = useState("");

    /** ✅ Format yyyy-mm-dd → dd-mm-yyyy */
    const formatDisplayDate = (date) => {
        if (!date) return "";
        const [y, m, d] = date.split("-");
        return `${d}-${m}-${y}`;
    };

    /** ✅ Handle Partner DOB Change */
    const handlePartnerDobChange = (index, value) => {
        const updated = [...partnersDob];
        updated[index] = { dateOfBirth: value?.apiDate || value }; // Ensure correct structure
        setPartnersDob(updated);
    };

    /** ✅ Add Partner Field */
    const addPartnerField = () => {
        if (partnersDob.length < 10) {
            setPartnersDob([...partnersDob, { dateOfBirth: "" }]);
        }
    };

    /** ✅ Remove Partner Field */
    const removePartnerField = (index) => {
        if (partnersDob.length > 1) {
            const updated = [...partnersDob];
            updated.splice(index, 1);
            setPartnersDob(updated);
        }
    };

    /** ✅ Submit API */
    const submit = async () => {
        try {
            if (!launchDate) return setError("Launch Date is required");
            if (partnersDob.some((p) => !p.dateOfBirth)) return setError1("All partner DOBs are required");

            const headers = await userToken();
            const res = await axios.post(
                `${API}business/partner/launchDate`,
                {
                    launchDate: launchDate?.apiDate || launchDate,
                    partners: partnersDob,
                },
                { headers }
            );
            if (res?.data.success) {
                navigation.navigate("WithPartnerLauchDateAnalysis", {
                    data: res.data.data,
                });
            }
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <Wrapper>
            <PremiumText text="Find the most auspicious dates to launch your business based on your numerological profile." />

            {/* Launch Date Input */}
            <Number_Input
                label="Business Launch Date"
                importent={true}
                placeholder="DD-MM-YYYY"
                onChangeNumber={setLaunchDate}
                value={launchDate?.displayDate}
                type="dob"
                error={error}
            />

            {/* Partners Section */}
            <View style={{ marginTop: ms(20) }}>
                <H2 text="Partners Details" />

                {partnersDob.map((partner, index) => (
                    <View key={index} style={styles.partnerRow}>
                        <View style={{ flex: 1 }}>
                            <Number_Input
                                type="dob"
                                placeholder="DD-MM-YYYY"
                                label={`Partner ${index + 1} DOB`}
                                importent={true}
                                value={formatDisplayDate(partner?.dateOfBirth)}
                                onChangeNumber={(value) =>
                                    handlePartnerDobChange(index, value)
                                }
                                error={error1}
                            />
                        </View>

                        {partnersDob.length > 1 && (
                            <TouchableOpacity
                                onPress={() => removePartnerField(index)}
                                style={styles.deleteBtn}
                            >
                                <Text style={styles.deleteText}>Delete</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                ))}

                {/* Add Partner Button */}
                <TouchableOpacity
                    onPress={addPartnerField}
                    style={[
                        styles.addBtn,
                        {
                            backgroundColor:
                                partnersDob.length >= 10 ? "#d6d6d6" : "#f0f0f0",
                        },
                    ]}
                    disabled={partnersDob.length >= 10}
                >
                    <Text style={styles.addBtnText}>+ Add Another Partner</Text>
                </TouchableOpacity>

                <Para text="You can add up to 10 partners with their birth details for numerology comparison." />

                <Information text="The analysis will determine if your chosen launch date aligns well with your business partners' numerological profiles, helping you identify the most favorable timing for your business venture." />

                <Button text="Analyze" onPress={submit} />
            </View>
        </Wrapper>
    );
};

export default Launch;

const styles = StyleSheet.create({
    partnerRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: moderateScale(10),
        position: "relative",
    },
    addBtn: {
        backgroundColor: "#f0f0f0",
        padding: moderateScale(10),
        borderRadius: 8,
        alignItems: "center",
        marginTop: moderateScale(10),
    },
    addBtnText: {
        color: "#333",
        fontWeight: "500",
    },
    deleteBtn: {
        position: "absolute",
        right: ms(10),
        top: ms(25),
    },
    deleteText: {
        color: "red",
        fontSize: moderateScale(12),
        fontWeight: "bold",
    },
});
