import React, { useRef, useState } from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import Wrapper from "../../../Wrapper";
import { Button, PremiumText } from "../../../../common/input";
import { Number_Input } from "../../../../common/Number_Input";
import { moderateScale, ms } from "react-native-size-matters";
import axios from "axios";
import { API } from "@env";
import { userToken } from "../../../../utils/userToken";
import { H2, Para } from "../../../../common/TestTag";
import { Information, Warning } from "../../../../common/UsingChaldeanSystemDisclaimer";
import CommonBox from "../../../../common/commonBox";
import { Colors } from "../../../../common/color";

const Launch = ({ navigation }) => {
    const [launchDate, setLaunchDate] = useState("");
    const [launchDateError, setLaunchDateError] = useState("");

    const [partnersDob, setPartnersDob] = useState([""]);
    const [partnerErrors, setPartnerErrors] = useState([""]);
    const [loading, setLoading] = useState(false);

    const launchRef = useRef(null);
    const partnerRefs = useRef([]);

    const resetFields = () => {
        setLaunchDate("");
        setPartnersDob([""]);
        setLaunchDateError("");
        setPartnerErrors([""]);

        launchRef.current?.blur?.();
        partnerRefs.current?.forEach(ref => ref?.blur?.());
    };

    const handlePartnerDobChange = (index, value) => {
        const updated = [...partnersDob];
        updated[index] = value;
        setPartnersDob(updated);

        const err = [...partnerErrors];
        err[index] = !value?.apiDate ? "Partner DOB is required" : "";
        setPartnerErrors(err);
    };

    const addPartnerField = () => {
        if (partnersDob.length < 5) {
            setPartnersDob([...partnersDob, ""]);
            setPartnerErrors([...partnerErrors, ""]);
        }
    };

    const removePartnerField = (index) => {
        if (partnersDob.length > 1) {
            const updatedDob = [...partnersDob];
            const updatedErr = [...partnerErrors];

            updatedDob.splice(index, 1);
            updatedErr.splice(index, 1);

            setPartnersDob(updatedDob);
            setPartnerErrors(updatedErr);
        }
    };

    const submit = async () => {
        if (loading) return;
        setLaunchDateError("");
        setPartnerErrors([...partnerErrors]);

        /* ✅ Launch Date Validation */
        if (!launchDate || !launchDate.apiDate) {
            setLaunchDateError("Launch Date is required");
            launchRef.current?.focus?.();
            return;
        }

        /* ✅ At least one partner DOB */
        const filledPartners = partnersDob.filter(p => p?.apiDate);
        if (filledPartners.length === 0) {
            const err = [...partnerErrors];
            err[0] = "Partner DOB is required";
            setPartnerErrors(err);
            return;
        }

        /* ✅ Validate each partner */
        let hasError = false;
        const err = [...partnerErrors];

        partnersDob.forEach((partner, index) => {
            if (!partner || !partner.apiDate) {
                err[index] = "Partner DOB is required";
                hasError = true;
            }
        });

        setPartnerErrors(err);
        if (hasError) return;

        const payload = {
            launchDate: launchDate.apiDate,
            partners: partnersDob.map(p => ({
                dateOfBirth: p.apiDate,
            })),
        };

        try {
            setLoading(true);
            const headers = await userToken();
            const { data } = await axios.post(
                `${API}business/partner/launchDate`,
                payload,
                { headers }
            );

            if (data?.success) {
                resetFields(); // ✅ RESET AFTER SUCCESS
                navigation.navigate(
                    "WithPartnerLauchDateAnalysis",
                    { data: data.data }
                );
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false); // ✅ always stop loading
        }
    };

    return (
        <Wrapper>
            <PremiumText text="Find the most auspicious launch dates for your business based on your partner's numerological profile." />

            {/* Launch Date */}
            <Number_Input
                label="Business Launch Date"
                importent
                placeholder="DD-MM-YYYY"
                type="dob"
                value={launchDate}
                onChangeNumber={setLaunchDate}
                error={launchDateError}
                ref={launchRef}
            />

            {/* Partners */}
            <View style={{ marginTop: ms(20) }}>
                <H2 text="Business Partners" />

                {partnersDob.map((partner, index) => (
                    <View key={index} style={styles.partnerRow}>
                        <Number_Input
                            label={`Partner ${index + 1} DOB`}
                            importent
                            placeholder="DD-MM-YYYY"
                            type="dob"
                            value={partner}
                            onChangeNumber={(value) =>
                                handlePartnerDobChange(index, value)
                            }
                            error={partnerErrors[index]}
                            ref={el => (partnerRefs.current[index] = el)}
                            style={{ flex: 1 }}
                            max
                        />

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

                {partnersDob.length < 5 && (
                    <TouchableOpacity
                        onPress={addPartnerField}
                        style={styles.addBtn}
                    >
                        <Text style={styles.addBtnText}>
                            + Add Another Partner
                        </Text>
                    </TouchableOpacity>
                )}

                <Para text="You can add up to 5 partners. Enter the details of all business partners for accurate analysis." />

                <CommonBox backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300} >
         <Para text={`The analysis will determine if your chosen launch date aligns well with your business partners's numerological profiles,helping you identify the most favorable timing for your business venture.`} style={{color:Colors.textBlue600,textAlign:'justify',fontSize:ms(14),fontWeight:'500'}}/>
      </CommonBox>

                <Button text="Analyze Launch Date Compatibility" onPress={submit} loading={loading} disabled={loading} />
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
