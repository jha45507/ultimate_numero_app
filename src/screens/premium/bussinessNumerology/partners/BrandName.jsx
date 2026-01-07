// import React, { useEffect, useState } from "react";
// import { StyleSheet, Text, ToastAndroid, TouchableOpacity, View } from "react-native";
// import Wrapper from "../../../Wrapper";
// import { Button, PremiumText } from "../../../../common/input";
// import { H2, Para } from "../../../../common/TestTag";
// import { Number_Input } from "../../../../common/Number_Input";
// import { RightResult } from "../../../../common/UsingChaldeanSystemDisclaimer";
// import { moderateScale, ms } from "react-native-size-matters";
// import { fs } from "../../../../common/fontSize";
// import axios from "axios";
// import { API } from "@env";
// import { userToken } from "../../../../utils/userToken";
// import { useSelector } from "react-redux";
// import { selectUser } from "../../../../store/userSlice";

// const BrandName = ({ navigation }) => {
//     const user = useSelector(selectUser);

//     const [brandName, setBrandName] = useState("");
//     const [partners, setPartners] = useState([{ name: "", dateOfBirth: "" }]);

//     const [errorBrand, setErrorBrand] = useState("");
//     const [errorPartnerName, setErrorPartnerName] = useState("");
//     const [errorPartnerDob, setErrorPartnerDob] = useState("");

//     /** ✅ Format yyyy-mm-dd → dd-mm-yyyy */
//     const formatDisplayDate = (date) => {
//         if (!date) return "";
//         const [y, m, d] = date.split("-");
//         return `${d}-${m}-${y}`;
//     };

//     /** ✅ Format dd-mm-yyyy → yyyy-mm-dd */
//     const formatAPIDate = (date) => {
//         if (!date) return "";
//         const [d, m, y] = date.split("-");
//         return `${y}-${m}-${d}`;
//     };

//     /** ✅ Handle Partner Name Change */
//     const handlePartnerNameChange = (index, value) => {
//         const regex = /^[a-zA-Z\s]*$/;
//         if (!regex.test(value)) {
//             ToastAndroid.show("Please enter a valid name (letters and spaces only).", ToastAndroid.SHORT);
//             return;
//         }
//         const updated = [...partners];
//         updated[index].name = value;
//         setPartners(updated);
//     };

//     /** ✅ Handle Partner DOB Change */
//     const handlePartnerDobChange = (index, value) => {
//         const updated = [...partners];
//         updated[index].dateOfBirth = value;
//         setPartners(updated);
//     };

//     /** ✅ Add Partner Field */
//     const addPartnerField = () => {
//         if (partners.length < 10) {
//             setPartners([...partners, { name: "", dateOfBirth: "" }]);
//         }
//     };

//     /** ✅ Remove Partner Field */
//     const removePartnerField = (index) => {
//         if (partners.length > 1) {
//             const updated = partners.filter((_, i) => i !== index);
//             setPartners(updated);
//         }
//     };

//     /** ✅ Validate & Submit */
//     const submit = async () => {
//         setErrorBrand("");
//         setErrorPartnerName("");
//         setErrorPartnerDob("");

//         if (!brandName.trim()) {
//             setErrorBrand("Brand Name Required");
//             return;
//         }

//         const hasEmptyName = partners.some((p) => !p.name.trim());
//         const hasEmptyDob = partners.some((p) => !p.dateOfBirth);

//         if (hasEmptyName) {
//             setErrorPartnerName("All Partner Names Required");
//             return;
//         }
//         if (hasEmptyDob) {
//             setErrorPartnerDob("All Partner DOBs Required");
//             return;
//         }

//         try {
//             const headers = await userToken();

//             // Convert DOBs to API format before sending
//             const formattedPartners = partners.map((p) => ({
//                 ...p,
//                 dateOfBirth: p.dateOfBirth.apiDate ? p.dateOfBirth.apiDate : formatAPIDate(p.dateOfBirth),
//             }));

//             const res = await axios.post(
//                 `${API}business/partner/brandNameCompatible`,
//                 { brandName, partners: formattedPartners },
//                 { headers }
//             );

//             if (res?.data?.success) {
//                 navigation.navigate("WithPartnerBrandNameResults", {
//                     data: res.data.data,
//                 });
//             }
//         } catch (err) {
//             console.log("Error submitting brand compatibility:", err);
//             ToastAndroid.show("Something went wrong. Please try again.", ToastAndroid.SHORT);
//         }
//     };

//     /** ✅ Initialize First Partner with User Data */
//     useEffect(() => {
//         if (user) {
//             setPartners([
//                 {
//                     name: user?.fullName || "",
//                     dateOfBirth: formatDisplayDate(user?.userDetails?.dob) || "",
//                 },
//             ]);
//         }
//     }, [user]);

//     return (
//         <Wrapper>
//             <PremiumText text="Discover how compatible your brand names are with the owner and partners based on numerological analysis." />

//             <H2 text="Brand Name" />
//             <Number_Input
//                 type="text"
//                 placeholder="Enter Your Brand Name"
//                 label="Brand Name"
//                 importent={true}
//                 value={brandName}
//                 onChangeNumber={setBrandName}
//                 error={errorBrand}
//             />

//             <View style={{ marginTop: ms(20) }}>
//                 <H2 text="Partners Details" />

//                 {partners.map((partner, index) => (
//                     <View key={index} style={styles.partnerRow}>
//                         <View style={{ flex: 1 }}>
//                             <Number_Input
//                                 label={`Partner ${index + 1} Name`}
//                                 type="text"
//                                 placeholder="Enter Partner Name"
//                                 importent={true}
//                                 value={partner.name}
//                                 onChangeNumber={(value) => handlePartnerNameChange(index, value)}
//                                 error={errorPartnerName}
//                             />

//                             <Number_Input
//                                 type="dob"
//                                 placeholder="DD-MM-YYYY"
//                                 label={`Partner ${index + 1} DOB`}
//                                 importent={true}
//                                 value={partner.dateOfBirth}
//                                 onChangeNumber={(value) => handlePartnerDobChange(index, value)}
//                                 error={errorPartnerDob}
//                                 max={true}
//                             />
//                         </View>

//                         {partners.length > 1 && (
//                             <TouchableOpacity onPress={() => removePartnerField(index)} style={styles.deleteBtn}>
//                                 <Text style={styles.deleteText}>Delete</Text>
//                             </TouchableOpacity>
//                         )}
//                     </View>
//                 ))}

//                 <TouchableOpacity
//                     onPress={addPartnerField}
//                     style={[
//                         styles.addBtn,
//                         { backgroundColor: partners.length >= 5 ? "#d6d6d6" : "#f0f0f0" },
//                     ]}
//                     disabled={partners.length >= 5}
//                 >
//                     <Text style={styles.addBtnText}>+ Add Another Partner</Text>
//                 </TouchableOpacity>

//                 <Para text="You can add up to 5 partners. Enter the details of all business partners." />
//             </View>

//             <RightResult text1="Your business name carries a specific vibration that can influence your business success, brand strength, and public response. The right alignment between your personal numbers and business name can support smoother growth and long-term achievements." />

//             <Button text="Check Compatibility" onPress={submit} />
//         </Wrapper>
//     );
// };

// export default BrandName;

// const styles = StyleSheet.create({
//     addBtn: {
//         padding: moderateScale(10),
//         borderRadius: 8,
//         alignItems: "center",
//         marginTop: moderateScale(10),
//     },
//     addBtnText: {
//         color: "#333",
//         fontWeight: "500",
//     },
//     partnerRow: {
//         backgroundColor: "#fafafa",
//         borderRadius: 8,
//         padding: moderateScale(10),
//         marginBottom: moderateScale(10),
//         position: "relative",
//     },
//     deleteBtn: {
//         position: "absolute",
//         right: ms(5),
//         top: ms(5),
//     },
//     deleteText: {
//         color: "red",
//         fontSize: fs.s,
//         fontWeight: "bold",
//     },
// });

import React, { useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from "react-native";
import Wrapper from "../../../Wrapper";
import { Button, PremiumText } from "../../../../common/input";
import { H2, Para } from "../../../../common/TestTag";
import { Number_Input } from "../../../../common/Number_Input";
import { RightResult } from "../../../../common/UsingChaldeanSystemDisclaimer";
import { moderateScale, ms } from "react-native-size-matters";
import { fs } from "../../../../common/fontSize";
import axios from "axios";
import { API } from "@env";
import { userToken } from "../../../../utils/userToken";
import CommonBox from "../../../../common/commonBox";
import { Colors } from "../../../../common/color";

const BrandName = ({ navigation }) => {
  const [brandName, setBrandName] = useState("");
  const [partners, setPartners] = useState([{ name: "", dob: "" }]);

  const [brandError, setBrandError] = useState("");
  const [partnerNameErrors, setPartnerNameErrors] = useState([""]);
  const [partnerDobErrors, setPartnerDobErrors] = useState([""]);

const brandNameRef = useRef(null);
const partnerNameRefs = useRef([]);
const partnerDobRefs = useRef([]);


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
      const updatedPartners = [...partners];
      const nameErr = [...partnerNameErrors];
      const dobErr = [...partnerDobErrors];

      updatedPartners.splice(index, 1);
      nameErr.splice(index, 1);
      dobErr.splice(index, 1);

      setPartners(updatedPartners);
      setPartnerNameErrors(nameErr);
      setPartnerDobErrors(dobErr);
    }
  };

  /** ✅ Reset All Fields (Reference Style) */
const resetFields = () => {
  setBrandName("");
  setBrandError("");

  setPartners([{ name: "", dob: "" }]);
  setPartnerNameErrors([""]);
  setPartnerDobErrors([""]);

  brandNameRef.current?.blur();
  partnerNameRefs.current.forEach(ref => ref?.blur());
  partnerDobRefs.current.forEach(ref => ref?.blur());
};


  /** ✅ Submit (Reference-style Validation) */
  const submit = async () => {
    setBrandError("");
    setPartnerNameErrors([...partnerNameErrors]);
    setPartnerDobErrors([...partnerDobErrors]);

    if (!brandName.trim()) {
      setBrandError("Brand Name is required");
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

    const payload = {
      brandName: brandName.trim(),
      partners: partners.map((p) => ({
        name: p.name.trim(),
        dateOfBirth: p.dob.apiDate,
      })),
    };

    try {
      const headers = await userToken();
      const res = await axios.post(
        `${API}business/partner/brandNameCompatible`,
        payload,
        { headers }
      );

      if (res?.data?.success) {
        resetFields();
        navigation.navigate("WithPartnerBrandNameResults", {
          data: res.data.data,
        });
      }
    } catch (error) {
      console.log(error);
      ToastAndroid.show("Something went wrong", ToastAndroid.SHORT);
    }
  };

  return (
    <Wrapper>
      <PremiumText text="Discover how compatible your brand name is with your business partners based on numerological analysis." />

      <H2 text="Brand Name" />
      <Number_Input
        type="text"
        label="Brand Name"
        placeholder="Enter Brand Name"
        value={brandName}
        onChangeNumber={setBrandName}
        error={brandError}
        importent
        ref={brandNameRef}
      />

      <H2 text="Partners Details" />

      {partners.map((partner, index) => (
        <View key={index} style={styles.partnerRow}>
          <Number_Input
            label={`Partner ${index + 1} Name`}
            type="text"
            placeholder="Enter Partner's Full Name"
            value={partner.name}
            onChangeNumber={(v) => handlePartnerNameChange(index, v)}
            error={partnerNameErrors[index]}
            importent
            ref={(el) => (partnerNameRefs.current[index] = el)}
          />

          <Number_Input
            label={`Partner ${index + 1} DOB`}
            type="dob"
            placeholder="DD-MM-YYYY"
            value={partner.dob}
            onChangeNumber={(v) => handlePartnerDobChange(index, v)}
            error={partnerDobErrors[index]}
            max
            importent
            ref={(el) => (partnerDobRefs.current[index] = el)}
          />

          {partners.length > 1 && (
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => removePartnerField(index)}
            >
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          )}
        </View>
      ))}

      {partners.length < 5 && (
        <TouchableOpacity onPress={addPartnerField} style={styles.addBtn}>
          <Text style={styles.addBtnText}>+ Add Partner</Text>
        </TouchableOpacity>
      )}

       <Para text="You can add up to 5 partners. Enter the details of all business partners." />
      <CommonBox backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300} >
         <Para text={`Your business name carries a specific vibration that can influence your business success, brand strength, and public response. The right alignment between your partners&apos; numbers and business name can support smoother growth and long-term achievements.`} style={{color:Colors.textBlue600,textAlign:'justify',fontSize:ms(14),fontWeight:'500'}}/>
      </CommonBox>

      {/* <Para text="You can add up to 5 partners. Enter the exact details for accurate compatibility analysis." />

      <RightResult text1="Your business name carries a specific vibration that can influence success, public trust, and long-term growth." /> */}

      <Button text="Check Brand Name Compatibility" onPress={submit} />
    </Wrapper>
  );
};

export default BrandName;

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
});
