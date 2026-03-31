import React, { useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";
import axios from "axios";
import { API } from "@env";

import Wrapper from "../../../Wrapper";
import { Button, PremiumText } from "../../../../common/input";
import { Number_Input } from "../../../../common/Number_Input";
import { fs } from "../../../../common/fontSize";
import { moderateScale, ms } from "react-native-size-matters";
import { userToken } from "../../../../utils/userToken";
import { Warning } from "../../../../common/UsingChaldeanSystemDisclaimer";
import { H2, Para } from "../../../../common/TestTag";
import CommonBox from "../../../../common/commonBox";
import { Colors } from "../../../../common/color";

const Address = ({ navigation }) => {
  const [address, setAddress] = useState("");
  const [partners, setPartners] = useState([{ name: "", dob: "" }]);

  const [addressError, setAddressError] = useState("");
  const [partnerNameErrors, setPartnerNameErrors] = useState([""]);
  const [partnerDobErrors, setPartnerDobErrors] = useState([""]);

  const addressRef = useRef(null);
  const partnerNameRefs = useRef([]);
  const partnerDobRefs = useRef([]);
  const [loading, setLoading] = useState(false);

  /** ✅ Partner Name Change */
  const handlePartnerNameChange = (index, value) => {
    const regex = /^[a-zA-Z\s]*$/;
    if (!regex.test(value)) return;

    const updated = [...partners];
    updated[index].name = value;
    setPartners(updated);

    const err = [...partnerNameErrors];
    err[index] = value.trim() === "" ? "Partner name is required" : "";
    setPartnerNameErrors(err);
  };

  /** ✅ Partner DOB Change */
  const handlePartnerDobChange = (index, value) => {
    const updated = [...partners];
    updated[index].dob = value;
    setPartners(updated);

    const err = [...partnerDobErrors];
    err[index] = !value?.apiDate ? "Date of Birth is required" : "";
    setPartnerDobErrors(err);
  };

  /** ✅ Add Partner */
  const addPartnerField = () => {
    if (partners.length < 5) {
      setPartners([...partners, { name: "", dob: "" }]);
      setPartnerNameErrors([...partnerNameErrors, ""]);
      setPartnerDobErrors([...partnerDobErrors, ""]);
    }
  };

  /** ✅ Remove Partner */
  const removePartnerField = (index) => {
    if (partners.length > 1) {
      const p = [...partners];
      const nErr = [...partnerNameErrors];
      const dErr = [...partnerDobErrors];

      p.splice(index, 1);
      nErr.splice(index, 1);
      dErr.splice(index, 1);

      setPartners(p);
      setPartnerNameErrors(nErr);
      setPartnerDobErrors(dErr);
    }
  };

  /** ✅ Reset Fields */
  const resetFields = () => {
    setAddress("");
    setAddressError("");

    setPartners([{ name: "", dob: "" }]);
    setPartnerNameErrors([""]);
    setPartnerDobErrors([""]);

    addressRef.current?.blur();
    partnerNameRefs.current.forEach(r => r?.blur());
    partnerDobRefs.current.forEach(r => r?.blur());
  };

  /** ✅ Submit (Reference-Style Validation) */
  const handleSubmit = async () => {
    if (loading) return;
    setAddressError("");
    setPartnerNameErrors([...partnerNameErrors]);
    setPartnerDobErrors([...partnerDobErrors]);

    if (!address.trim()) {
      setAddressError("Business Address is required");
      return;
    }

    let hasError = false;
    const nameErr = [...partnerNameErrors];
    const dobErr = [...partnerDobErrors];

    partners.forEach((p, index) => {
      if (!p.name.trim()) {
        nameErr[index] = "Partner name is required";
        hasError = true;
      }
      if (!p.dob?.apiDate) {
        dobErr[index] = "Date of Birth is required";
        hasError = true;
      }
    });

    setPartnerNameErrors(nameErr);
    setPartnerDobErrors(dobErr);

    if (hasError) return;

    try {
      setLoading(true);
      const headers = await userToken();

      const payload = {
        businessAddress: address.replace(/\s+/g, ' ').trim(),
        partners: partners.map(p => ({
          //name: p.name.trim(),
          name: p.name.replace(/\s+/g, ' ').trim(),
          dateOfBirth: p.dob.apiDate,
        })),
      };

      const res = await axios.post(
        `${API}business/partner/businessAddress`,
        payload,
        { headers }
      );

      if (res?.data?.success) {
        resetFields();
        navigation.navigate("WithPartnerAddressResults", {
          data: res.data.data,
        });
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Something went wrong",);
    } finally {
    setLoading(false); // ✅ always stop loading
  }
  };

  return (
    <Wrapper>
      <PremiumText text="Analyze your business address compatibility with your partner's numerological profile for optimal success and prosperity." />

      <Number_Input
        label="Business Address"
        type="text"
        placeholder="e.g., 123 Main St, A-45 Business Park, #456 Commercial Plaza"
        value={address}
        onChangeNumber={setAddress}
        error={addressError}
        importent
        ref={addressRef}
      />

        <CommonBox heading={'Example formats:'} backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300} >
                <View style={styles.exampleTags}>
                    {['123 Main St','A-45 Business Park', 'B/12 Tower','#456 Plaza', 'Suite 789', 'Floor 3A' ].map((item, index) => (
                        <Text key={index} style={styles.exampleTag}>
                            {item}
                        </Text>
                    ))}
                </View>
                <Para text={`Enter your business address — we'll extract the numbers automatically for analysis`} style={{color:Colors.textBlue600}}/>
            </CommonBox>

      <View style={{ marginTop: ms(20) }}>
        <H2 text="Business Partners" />

        {partners.map((partner, index) => (
          <View key={index} style={styles.partnerRow}>
            <Number_Input
              label={`Partner ${index + 1} Name`}
              type="text"
              placeholder="Enter Partner's Full Name"
              value={partner.name}
              onChangeNumber={v => handlePartnerNameChange(index, v)}
              error={partnerNameErrors[index]}
              importent
              ref={el => (partnerNameRefs.current[index] = el)}
            />

            <Number_Input
              label={`Partner ${index + 1} DOB`}
              type="dob"
              placeholder="DD-MM-YYYY"
              value={partner.dob}
              onChangeNumber={v => handlePartnerDobChange(index, v)}
              error={partnerDobErrors[index]}
              max
              importent
              ref={el => (partnerDobRefs.current[index] = el)}
            />

            {partners.length > 1 && (
              <TouchableOpacity
                onPress={() => removePartnerField(index)}
                style={styles.deleteBtn}
              >
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}

        {partners.length < 5 && (
          <TouchableOpacity onPress={addPartnerField} style={styles.addBtn}>
            <Text style={styles.addBtnText}>+ Add Another Partner</Text>
          </TouchableOpacity>
        )}

        <Para text="You can add up to 5 partners. Enter the details of all business partners for accurate analysis." />
      </View>

      <Warning text=" Your business address energy affects success, prosperity, and growth. We'll analyze how well it aligns with your partners's numerological profiles." />

      <Button text="Analyze Business Address Compatibility" onPress={handleSubmit} loading={loading} disabled={loading} />
    </Wrapper>
  );
};

export default Address;

const styles = StyleSheet.create({
   partnerRow: {
    backgroundColor: "#fafafa",
    borderRadius: 8,
    padding: moderateScale(10),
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
    right: ms(5),
    top: ms(5),
  },
  deleteText: {
    color: "red",
    fontSize: fs.s,
    fontWeight: "bold",
  },
   exampleTags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: ms(10),
       //marginBottom: ms(10),
    },
    exampleTag: {
        backgroundColor: '#CFE4FF',
        padding: ms(5),
        fontSize: fs.sm,
        fontWeight: '600',
        color: '#2B6CB0',
    },
});
