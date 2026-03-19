import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../screens/user/Login';
import Drawer from './Drawer';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated } from '../store/userSlice';
import TodayPrediction from '../screens/free/TodayPrediction';
import MonthlyPrediction from '../screens/free/MonthlyPrediction';
import YearlyPrediction from '../screens/free/YearlyPrediction';
import { AuthContext } from '../functions/AuthContext';
import NameCompatibility from '../screens/free/NameCompatibility';
import LuckyColor from '../screens/free/LuckyColor';
import Knowabout from '../screens/free/Knowabout';
import LuckyNumber from '../screens/free/LuckyNumber';
import LoshuGrid from '../screens/free/LoshuGrid';
import AboutGrid from '../screens/free/loshugridComponents/AboutGrid';
import Karmic from '../screens/free/Karmic';
import Adhar from '../screens/free/Adhar';
import Passport from '../screens/free/Passport';
import Driving from '../screens/free/Driving';
import { fs } from '../common/fontSize';
import ChildNumerology from '../screens/premium/childNumerology/ChildNumerology';
//import LuckyName from '../screens/premium/luckyName/LuckyName';
import NameCorrection from '../screens/premium/nameCorrection/Input';
//import CareerGuidance from '../screens/premium/careerGuidance/CareerGuidance';
import MobileNumerology from '../screens/premium/mobileNumerology/MobileNumerology';
import HouseNumerology from '../screens/premium/houseNumerology/HouseNumerology';
import VehicleNumerology from '../screens/premium/vihicleNumerology/VehicleNumerology';
import MerriageNumerology from '../screens/premium/marriageNumerology/MerriageNumerology';
import BusinessNemerology from '../screens/premium/bussinessNumerology/BusinessNemerology';
import FinancialNumerology from '../screens/premium/FinancialNumerology/FinancialNumerology';
//import HealthNumerology from '../screens/premium/healthNumerology/HealthNumerology';
import Vastu from '../screens/premium/vastu/vastu';
import DateOfBirth from '../screens/premium/childNumerology/DateOfBirth';
import ResultOfDateOfBirth from '../screens/premium/childNumerology/result/ResultOfDateOfBirth';
import Alphabets from '../screens/premium/childNumerology/Alphabets';
import CareerGuidanceChild from '../screens/premium/childNumerology/CareerGuidance';
import NameCorrectionChild from '../screens/premium/childNumerology/NameCorrection';
import ResultOfAlphabet from '../screens/premium/childNumerology/result/ResultOfAlphabet';
import ResultOfCareerGuidance from '../screens/premium/childNumerology/result/ResultOfCareerGuidance';
import ResultOfNameCorrection from '../screens/premium/childNumerology/result/ResultOfNameCorrection';
import ChildLuckyName from '../screens/premium/childNumerology/ChildLuckyName';
import ResultOfLuckyName from '../screens/premium/childNumerology/result/ResultOfLuckyName';
import Single from '../screens/premium/bussinessNumerology/Single';
import Partners from '../screens/premium/bussinessNumerology/Partners';

import BrandName from '../screens/premium/bussinessNumerology/single/BrandName';
import Address from '../screens/premium/bussinessNumerology/single/Address';
import LauchDate from '../screens/premium/bussinessNumerology/single/LauchDate';
import LogoColor from '../screens/premium/bussinessNumerology/single/LogoColor';
import Hiring from '../screens/premium/bussinessNumerology/single/Hiring';

import PBrandName from '../screens/premium/bussinessNumerology/partners/BrandName';
import PAddress from '../screens/premium/bussinessNumerology/partners/Address';
import PLauchDate from '../screens/premium/bussinessNumerology/partners/Launch';
import PartnersComaptibility from '../screens/premium/bussinessNumerology/partners/PartnersComaptibility';
import BrandNameResult from '../screens/premium/bussinessNumerology/results/single/BrandNameResult';
import AddressResults from '../screens/premium/bussinessNumerology/results/single/AddressResults';
import LauchDateAnalysis from '../screens/premium/bussinessNumerology/results/single/LauchDateAnalysis';
import LogoColorResults from '../screens/premium/bussinessNumerology/results/single/LogoColorResults';
import HiringResults from '../screens/premium/bussinessNumerology/results/single/HiringResults';
import WithPartnerLauchDateAnalysis from '../screens/premium/bussinessNumerology/results/partners/WithPartnerLauchDateAnalysis';
import WithPartnerAddressResults from '../screens/premium/bussinessNumerology/results/partners/WithPartnerAddressResults';
import WithPartnerBrandNameResults from '../screens/premium/bussinessNumerology/results/partners/WithPartnerBrandNameResults';
import PartnersComaptibilityResult from '../screens/premium/bussinessNumerology/results/partners/PartnersComaptibilityResult';
import Input from '../screens/premium/marriageNumerology/rightageofmarriage/Input';
import Input1 from '../screens/premium/marriageNumerology/partnerscompatibility/Input';
import Input2 from '../screens/premium/marriageNumerology/meetingdate/Input';
import Input3 from '../screens/premium/marriageNumerology/marriagedate/Input';
import Input4 from '../screens/premium/marriageNumerology/marriagename/Input';
import Input5 from '../screens/premium/marriageNumerology/marriagehouse/Input';
import Result from '../screens/premium/marriageNumerology/rightageofmarriage/Result';
import Result1 from '../screens/premium/marriageNumerology/partnerscompatibility/Result';
import Result2 from '../screens/premium/marriageNumerology/meetingdate/Result';
import Result3 from '../screens/premium/marriageNumerology/marriagedate/Result';
import Result4 from '../screens/premium/marriageNumerology/marriagename/Result';
import Result5 from '../screens/premium/marriageNumerology/marriagehouse/Result';
import MobileInput from '../screens/premium/mobileNumerology/existingNumber/Input';
import MobileInput1 from '../screens/premium/mobileNumerology/newNumber/Input';
import MobileExistingResult from '../screens/premium/mobileNumerology/existingNumber/Result';
import MobileNewResult from '../screens/premium/mobileNumerology/newNumber/Result';
import RentedInput from '../screens/premium/houseNumerology/rentedHouse/Input';
import OwnedInput from '../screens/premium/houseNumerology/ownedHouse/Input';
import HouseRentedResult from '../screens/premium/houseNumerology/rentedHouse/Result';
import RentedResult from '../screens/premium/houseNumerology/rentedHouse/Result';
import OwnedResult from '../screens/premium/houseNumerology/ownedHouse/Result';
import VehicleNumberInput from '../screens/premium/vihicleNumerology/vehicleNumber/Input';
import LuckyVehicleColor from '../screens/premium/vihicleNumerology/luckyVehicleColor/Input';
import LuckyDateResult from '../screens/premium/vihicleNumerology/luckyDate/Result';
import LuckyVehicleColorResult from '../screens/premium/vihicleNumerology/luckyVehicleColor/Result';
import VehicleNumberResult from '../screens/premium/vihicleNumerology/vehicleNumber/Result';
import LuckyVehicleColorInput from '../screens/premium/vihicleNumerology/luckyVehicleColor/Input';
import LuckyDateInput from '../screens/premium/vihicleNumerology/luckyDate/Input';
import InvestmentInput from '../screens/premium/FinancialNumerology/Investment/Input';
import BankAccountInput from '../screens/premium/FinancialNumerology/BankAccountNumber/Input';
import InvestmentResult from '../screens/premium/FinancialNumerology/Investment/Result';
import HealthNumerologyInput from '../screens/premium/healthNumerology/Input';
import HealthNumerologyResult from '../screens/premium/healthNumerology/Result';
import RemedyForWealthResult from '../screens/premium/FinancialNumerology/remedyForWealth.js/Result';
import BankAccountResult from '../screens/premium/FinancialNumerology/BankAccountNumber/Result';
import VastuOptions from '../screens/premium/vastu/vastuOptions';
import NameCorrectionInput from '../screens/premium/nameCorrection/Input';
import NameCorrectionResult from '../screens/premium/nameCorrection/Result';
//import CareerGuidanceInput from '../screens/premium/careerGuidance/Input';
import CareerGuidanceResult from '../screens/premium/careerGuidance/Result';
import SplashScreen from '../screens/splash/Splash';
import CareerGuidanceInput from '../screens/premium/careerGuidance/Input';
import LuckyNameInput from '../screens/premium/luckyName/Input';
import LuckyNameResult from '../screens/premium/luckyName/Result';
import PricingPage from '../screens/pricing/pricingPage';
import SubscriptionStatus from '../screens/paymentStatus/subscriptionPaymentStatus';
import SubscriptionStatusScreen from '../screens/settings/subscriptionStatusScreen';
import AccountSetting from '../screens/settings/accountSetting';
import ContactUs from '../screens/settings/contactUs';
import { TouchableOpacity } from 'react-native';
import Icon from '../common/icons';
import { Colors } from '../common/color';
import { ms } from 'react-native-size-matters';
import ReportDetails from '../screens/reportsSection/reportDetails';
import ReportPaymentStatus from '../screens/paymentStatus/reportPaymentStatus';
import AllUserReports from '../screens/reportsSection/allUserReports';
import CourseDetails from '../screens/courseSection/courseDetails';
import VideoEnrollPaymentStatus from '../screens/paymentStatus/videoEnrollPaymentStatus';
import DownloadScreen from '../screens/myDownloads/downloadScreen';
import BookAppointment from '../screens/appointmentSection/appointment';
import ConsultationPaymentStatus from '../screens/paymentStatus/consultationPaymentStatus';
import AskYourQuestion from '../screens/askYourQuestionSection/askYourQuestion';
import ReviewYourQuestion from '../screens/askYourQuestionSection/reviewYourQuestion';
import AskQuesPaymentStatus from '../screens/paymentStatus/askQuesPaymentStatus';
import Paypal from '../functions/Paypal';
import ConsultationPaypal from '../functions/consultaionPaypal';
import ServicesPaypal from '../functions/ServicesPaypal';
import MyBookingScreen from '../screens/myBookings/myBookings';
import ReportPay from '../screens/myBookings/reportPay';
import ConsultationReportPaypal from '../functions/consultationReportPaypal';
import ConsultationReportPayStatus from '../screens/paymentStatus/consultationReportPayStatus';
//import MobileResult from '../screens/premium/mobileNumerology/existingnumber/Result';
const StackNavigation = createNativeStackNavigator();

const Stack = () => {
  const { isLoggedIn } = useContext(AuthContext);
  const isLoggedInWithUser = useSelector(selectIsAuthenticated);

  if (isLoggedInWithUser === null && isLoggedIn === undefined) return null;
   const initialRoute = isLoggedIn && isLoggedInWithUser ? 'Drawer' : 'SplashScreen';
  //const initialRoute = 'SplashScreen';

  return (
    // <StackNavigation.Navigator
    //   initialRouteName={initialRoute}
    //   screenOptions={{
    //     headerTitleStyle: { fontSize: fs.sl }, // custom font size
    //   }}
    // >
    <StackNavigation.Navigator
      initialRouteName={initialRoute}
      screenOptions={({ navigation }) => ({
        headerStyle: {
          backgroundColor: Colors.white,
          elevation: 5, // Android shadow (3D)
          shadowColor: '#000', // iOS shadow
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.15,
          shadowRadius: 6,
          borderBottomWidth: 0,
        },
        headerTitleStyle: {fontSize: ms(14),color:Colors.textPurple900,fontWeight:'500'},
        headerTitleAlign: 'left',
        headerBackTitleVisible: true,
        // headerLeft: () => (
        //     <Icon type="Feather" name="arrow-left" size={30} color={Colors.labelColor} style={{marginRight:10}} />
        // ),
      })}
    >
      {isLoggedIn && isLoggedInWithUser ? (
        <>
          <StackNavigation.Screen
            name="Drawer"
            component={Drawer}
            options={{ headerShown: false }}
          />

          {/* Numerology Insights Screens */}
          <>
            <StackNavigation.Screen
              options={{ title: "Today's Prediction" }}
              name="TodayPrediction"
              component={TodayPrediction}
            />
            <StackNavigation.Screen
              options={{ title: 'Monthly Prediction' }}
              name="MonthlyPrediction"
              component={MonthlyPrediction}
            />

            <StackNavigation.Screen
              options={{ title: 'Yearly Prediction' }}
              name="YearlyPrediction"x
              component={YearlyPrediction}
            />

            <StackNavigation.Screen
              options={{ title: 'Name Compatibility' }}
              name="NameComaptibility"
              component={NameCompatibility}
            />

            <StackNavigation.Screen
              options={{ title: 'Lucky Colors' }}
              name="LuckyColor"
              component={LuckyColor}
            />

            <StackNavigation.Screen
              options={{ title: 'Your Numerology Profile' }}
              name="Knowabout"
              component={Knowabout}
            />

            <StackNavigation.Screen
              options={{ title: 'Lucky Numbers & Days' }}
              name="LuckyNumber"
              component={LuckyNumber}
            />
            <StackNavigation.Screen
              options={{ title: 'Lo Shu Grid' }}
              name="LoshuGrid"
              component={LoshuGrid}
            />

            <StackNavigation.Screen
              options={{ title: 'About Lo Shu Grid' }}
              name="AboutGrid"
              component={AboutGrid}
            />

            <StackNavigation.Screen
              options={{ title: 'Karmic Debt Insights' }}
              name="Karmic"
              component={Karmic}
            />

            <StackNavigation.Screen
              options={{ title: 'Aadhaar Number Analysis' }}
              name="Adhar"
              component={Adhar}
            />

            <StackNavigation.Screen
              options={{ title: 'Passport Number Analysis' }}
              name="Passport"
              component={Passport}
            />

            <StackNavigation.Screen
              options={{ title: 'Driving Number Analysis' }}
              name="Driving"
              component={Driving}
            />
          </>

          {/* Premium Services */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Child Numerology' }}
              name="ChildNumerology"
              component={ChildNumerology}
            />

            {/* <StackNavigation.Screen
              options={{ title: 'Lucky Name' }}
              name="LuckyName"
              component={LuckyName}
            /> */}

            <StackNavigation.Screen
              options={{ title: 'Name Correction' }}
              name="NameCorrection"
              component={NameCorrection}
            />

            {/* <StackNavigation.Screen
              options={{ title: 'Career GUidance' }}
              name="CareerGyidance"
              component={CareerGuidance}
            /> */}

            <StackNavigation.Screen
              options={{ title: 'Mobile Number Analysis' }}
              name="MobileNumerology"
              component={MobileNumerology}
            />

            <StackNavigation.Screen
              options={{ title: 'House Number Analysis' }}
              name="HouseNumerology"
              component={HouseNumerology}
            />

            <StackNavigation.Screen
              options={{ title: 'Vehicle Numerology' }}
              name="VehicleNumerology"
              component={VehicleNumerology}
            />

            <StackNavigation.Screen
              options={{ title: 'Marriage Numerology' }}
              name="MarriageNumerology"
              component={MerriageNumerology}
            />

            <StackNavigation.Screen
              options={{ title: 'Business Numerology' }}
              name="BusinessNemerology"
              component={BusinessNemerology}
            />

            <StackNavigation.Screen
              options={{ title: 'Financial Numerology' }}
              name="FinancialNumerology"
              component={FinancialNumerology}
            />

            {/* <StackNavigation.Screen
              options={{ title: 'Health Numerology' }}
              name="HealthNumerologyInput"
              component={HealthNumerologyInput}
            /> */}

            <StackNavigation.Screen
              options={{ title: 'Vastu Options' }}
              name="Vastu"
              component={Vastu}
            />
            <StackNavigation.Screen
              options={{ title: 'Vastu Numerology' }}
              name="VastuOptions"
              component={VastuOptions}
            />
          </>

          {/* Child Numerology */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Find Lucky Date of Birth' }}
              name="DateOfBirth"
              component={DateOfBirth}
            />
            <StackNavigation.Screen
              options={{ title: 'Find Lucky Alphabet Letters' }}
              name="Alphabets"
              component={Alphabets}
            />
            <StackNavigation.Screen
              options={{ title: 'Career Guidance' }}
              name="CareerGuidance"
              component={CareerGuidanceChild}
            />
            <StackNavigation.Screen
              options={{ title: 'Name Correction' }}
              name="NameCorrectionChild"
              component={NameCorrectionChild}
            />
            <StackNavigation.Screen
              options={{ title: 'Know Lucky Name' }}
              name="ChildLuckyName"
              component={ChildLuckyName}
            />
          </>

          {/* Child Numerology Result */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Lucky Date Results' }}
              name="ResultOfDateOfBirth"
              component={ResultOfDateOfBirth}
            />
            <StackNavigation.Screen
              options={{ title: 'Lucky Letters Results' }}
              name="ResultOfAlphabet"
              component={ResultOfAlphabet}
            />
            <StackNavigation.Screen
              options={{ title: 'Career Guidance Results' }}
              name="ResultOfCareerGuidance"
              component={ResultOfCareerGuidance}
            />
            <StackNavigation.Screen
              options={{ title: 'Know Child Lucky Name' }}
              name="ResultOfNameCorrection"
              component={ResultOfNameCorrection}
            />
            <StackNavigation.Screen
              options={{ title: 'Name Compatibility Results' }}
              name="ResultOfLuckyName"
              component={ResultOfLuckyName}
            />
          </>

          {/* Business Numerology */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Single Business' }}
              name="Single"
              component={Single}
            />
            <StackNavigation.Screen
              options={{ title: 'Partnership Business' }}
              name="Partners"
              component={Partners}
            />
          </>

          {/* Own Business */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Brand Name Compatibility' }}
              name="BrandName"
              component={BrandName}
            />
            <StackNavigation.Screen
              options={{ title: 'Business Address Analysis' }}
              name="Address"
              component={Address}
            />
            <StackNavigation.Screen
              options={{ title: 'Launch Business Date' }}
              name="LauchDate"
              component={LauchDate}
            />
            <StackNavigation.Screen
              options={{ title: 'Brand Logo Color Analysis' }}
              name="LogoColor"
              component={LogoColor}
            />
            <StackNavigation.Screen
              options={{ title: 'Employee Hiring Analysis' }}
              name="Hiring"
              component={Hiring}
            />
          </>

          {/* Business in Partnership */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Brand Name Compatibility' }}
              name="BrandWithPartners"
              component={PBrandName}
            />
            <StackNavigation.Screen
              options={{ title: 'Business Address Analysis' }}
              name="AddressBusiness"
              component={PAddress}
            />
            <StackNavigation.Screen
              options={{ title: 'Launch Business Date' }}
              name="BusinessLaunch"
              component={PLauchDate}
            />
            <StackNavigation.Screen
              options={{ title: 'Business Partner Compatibility' }}
              name="Partnership"
              component={PartnersComaptibility}
            />
          </>

          {/* Own Business Result */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Brand Name Compatibility Results' }}
              name="BrandNameResults"
              component={BrandNameResult}
            />
            <StackNavigation.Screen
              options={{ title: 'Business Address Analysis Results' }}
              name="AddressResults"
              component={AddressResults}
            />
            <StackNavigation.Screen
              options={{ title: 'Business Launch Date Analysis' }}
              name="LauchDateAnalysis"
              component={LauchDateAnalysis}
            />
            <StackNavigation.Screen
              options={{ title: 'Brand Logo Color Analysis Results' }}
              name="LogoColorResults"
              component={LogoColorResults}
            />
            <StackNavigation.Screen
              options={{ title: 'Employee Hiring Analysis Results' }}
              name="HiringResults"
              component={HiringResults}
            />
          </>

          {/* Business in Partnership Result*/}
          <>
            <StackNavigation.Screen
              options={{ title: 'Brand Name Compatibility Results' }}
              name="WithPartnerBrandNameResults"
              component={WithPartnerBrandNameResults}
            />
            <StackNavigation.Screen
              options={{ title: 'Business Address Analysis Results' }}
              name="WithPartnerAddressResults"
              component={WithPartnerAddressResults}
            />
            <StackNavigation.Screen
              options={{ title: 'Business Launch Date Analysis' }}
              name="WithPartnerLauchDateAnalysis"
              component={WithPartnerLauchDateAnalysis}
            />
            <StackNavigation.Screen
              options={{ title: 'Business Partner Compatibility Results' }}
              name="PartnershipResult"
              component={PartnersComaptibilityResult}
            />
          </>

          {/* Marriage Numerology */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Right Age for Marriage' }}
              name="MarriageAge"
              component={Input}
            />

            <StackNavigation.Screen
              options={{ title: "Partner's Compatibility" }}
              name="MarriagePartner"
              component={Input1}
            />

            <StackNavigation.Screen
              options={{ title: 'Lucky Meeting Date' }}
              name="MarriageMeeting"
              component={Input2}
            />

            <StackNavigation.Screen
              options={{ title: 'Lucky Marriage Date' }}
              name="MarriageAgeDate"
              component={Input3}
            />

            <StackNavigation.Screen
              options={{ title: 'Name after Marriage Analysis' }}
              name="MarriageName"
              component={Input4}
            />

            <StackNavigation.Screen
              options={{ title: 'House Number After Marriage' }}
              name="MarriageHouse"
              component={Input5}
            />
          </>

          {/* marriage numerology result */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Right Age for Marriage' }}
              name="RightAgeResult"
              component={Result}
            />

            <StackNavigation.Screen
              options={{ title: 'Partner Compatibility Analysis' }}
              name="CompatibilityResult"
              component={Result1}
            />

            <StackNavigation.Screen
              options={{ title: 'Lucky Meeting Date Analysis' }}
              name="MeetingDateResult"
              component={Result2}
            />

            <StackNavigation.Screen
              options={{ title: 'Marriage Date Analysis' }}
              name="MarriageDateResult"
              component={Result3}
            />

            <StackNavigation.Screen
              options={{ title: 'Name After Marriage Analysis' }}
              name="MarriageNameResult"
              component={Result4}
            />

            <StackNavigation.Screen
              options={{ title: 'House Number After Marriage Analysis' }}
              name="MarriageHouseResult"
              component={Result5}
            />
          </>

          {/* Mobile number Numerology */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Analyze Existing Number' }}
              name="MobileExistingNumber"
              component={MobileInput}
            />

            <StackNavigation.Screen
              options={{ title: 'Find New Number' }}
              name="MobileNewNumber"
              component={MobileInput1}
            />
          </>

          {/* Mobile number numerology result */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Number Analysis Results' }}
              name="MobileExistingNumberResult"
              component={MobileExistingResult}
            />

            <StackNavigation.Screen
              options={{ title: 'Number Analysis Results' }}
              name="MobileNewNumberResult"
              component={MobileNewResult}
            />
          </>
          {/* House Numerology Input */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Rented House Analysis' }}
              name="HouseRentedInput"
              component={RentedInput}
            />

            <StackNavigation.Screen
              options={{ title: 'Owned House Analysis' }}
              name="HouseOwnedInput"
              component={OwnedInput}
            />
          </>

          {/* House Numerology Result */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Rented House Analysis Results' }}
              name="HouseRentedResult"
              component={RentedResult}
            />

            <StackNavigation.Screen
              options={{ title: 'Owned House Analysis Results' }}
              name="HouseOwnedResult"
              component={OwnedResult}
            />
          </>

          {/* Vehicle Numerology Input */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Lucky Vehicle Number' }}
              name="VehicleNumberInput"
              component={VehicleNumberInput}
            />

            <StackNavigation.Screen
              options={{ title: 'Lucky Vehicle Color' }}
              name="LuckyVehicleColorInput"
              component={LuckyVehicleColorInput}
            />
            <StackNavigation.Screen
              options={{ title: 'Lucky Purchase Date' }}
              name="LuckyDateInput"
              component={LuckyDateInput}
            />
          </>

          {/* Vehicle Numerology Result */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Vehicle Number Analysis Results' }}
              name="VehicleNumberResult"
              component={VehicleNumberResult}
            />
            <StackNavigation.Screen
              options={{ title: 'Lucky Vehicle Colors' }}
              name="LuckyVehicleColorResult"
              component={LuckyVehicleColorResult}
            />
            <StackNavigation.Screen
              options={{ title: 'Lucky Purchase date Analysis' }}
              name="LuckyDateResult"
              component={LuckyDateResult}
            />
          </>

          {/* Financial Numerology Input */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Investment Analysis' }}
              name="InvestmentInput"
              component={InvestmentInput}
            />

            <StackNavigation.Screen
              options={{ title: 'Bank Account Number Analysis' }}
              name="BankAccountInput"
              component={BankAccountInput}
            />
            {/* <StackNavigation.Screen
              options={{ title: 'Lucky Purchase Date' }}
              name="LuckyDateInput"
              component={LuckyDateInput}
            /> */}
          </>

          {/* Financial Numerology Result */}
          <>
            <StackNavigation.Screen
              options={{ title: 'Investment Analysis Results' }}
              name="InvestmentResult"
              component={InvestmentResult}
            />
            <StackNavigation.Screen
              options={{ title: 'Bank Account Analysis Results' }}
              name="BankAccountResult"
              component={BankAccountResult}
            />
            <StackNavigation.Screen
              options={{ title: 'Remedies for Wealth' }}
              name="RemedyForWealthResult"
              component={RemedyForWealthResult}
            />
          </>

          <>
          {/* Health Numerology Input */}
           <StackNavigation.Screen
              options={{ title: 'Health Numerology Analysis' }}
              name="HealthNumerologyInput"
              component={HealthNumerologyInput}
            />
          {/* Health Numerology Result */}
             <StackNavigation.Screen
              options={{ title: 'Health Analysis Results' }}
              name="HealthNumerologyResult"
              component={HealthNumerologyResult}
            />
          </>

          <>
          {/* Name Correction Numerology Input */}
           <StackNavigation.Screen
              options={{ title: 'Name Correction' }}
              name="NameCorrectionInput"
              component={NameCorrectionInput}
            />
          {/* Name Correction Numerology Result */}
             <StackNavigation.Screen
              options={{ title: 'Name Correction Results' }}
              name="NameCorrectionResult"
              component={NameCorrectionResult}
            />
          </>

          <>
          {/* Name Correction Numerology Input */}
           <StackNavigation.Screen
              options={{ title: 'Career Guidance' }}
              name="CareerGuidanceInput"
              component={CareerGuidanceInput}
            />
          {/* Name Correction Numerology Result */}
             <StackNavigation.Screen
              options={{ title: 'Career Guidance Results' }}
              name="CareerGuidanceResult"
              component={CareerGuidanceResult}
            />
          </>

          <>
          {/* Name Correction Numerology Input */}
           <StackNavigation.Screen
              options={{ title: 'Know Lucky Name' }}
              name="LuckyNameInput"
              component={LuckyNameInput}
            />
          {/* Name Correction Numerology Result */}
             <StackNavigation.Screen
              options={{ title: 'Pricing Page' }}
              name="PricingPage"
              component={PricingPage}
            />
          </>

           <StackNavigation.Screen
              options={{ title: 'Name Compatibility Results' }}
              name="LuckyNameResult"
              component={LuckyNameResult}
            />

            <StackNavigation.Screen
              options={{ title: 'Subscription' }}
              name="SubscriptionStatusScreen"
              component={SubscriptionStatusScreen}
            />

             <StackNavigation.Screen
              options={{ title: 'Account Setting' }}
              name="AccountSetting"
              component={AccountSetting}
            />

            <StackNavigation.Screen
              options={{ title: 'Contact Us' }}
              name="ContactUs"
              component={ContactUs}
            />

             <StackNavigation.Screen
              options={{ title: 'Report Details' }}
              name="ReportDetails"
              component={ReportDetails}
            />

             <StackNavigation.Screen
              options={{ title: 'My Reports' }}
              name="AllUserReports"
              component={AllUserReports}
            />

            <StackNavigation.Screen
              options={{ title: 'Course Details' }}
              name="CourseDetails"
              component={CourseDetails}
            />

            <StackNavigation.Screen
              name="SubscriptionStatus"
              component={SubscriptionStatus}
              options={{
                title: 'Subscription Status',
                headerBackVisible: false,
              }}
            />
            <StackNavigation.Screen
              name="ReportPaymentStatus"
              component={ReportPaymentStatus}
              options={{
                title: 'Report Payment Status',
                headerBackVisible: false,
              }}
            />
            <StackNavigation.Screen
              name="VideoEnrollPaymentStatus"
              component={VideoEnrollPaymentStatus}
              options={{
                title: 'Video Enrollment Status',
                headerBackVisible: false,
              }}
            />

            <StackNavigation.Screen
              name="ConsultationPaymentStatus"
              component={ConsultationPaymentStatus}
              options={{
                title: 'Consultation Payment Status',
                headerBackVisible: false,
              }}
            />

            <StackNavigation.Screen
              name="AskQuesPaymentStatus"
              component={AskQuesPaymentStatus}
              options={{
                title: 'Ask Your Question Payment Status',
                headerBackVisible: false,
              }}
            />
            <StackNavigation.Screen
              name="ConsultationReportPayStatus"
              component={ConsultationReportPayStatus}
              options={{
                title: 'Consulation Report Payment Status',
                headerBackVisible: false,
              }}
            />

            <StackNavigation.Screen
              options={{ title: 'My Downloads' }}
              name="DownloadScreen"
              component={DownloadScreen}
            />
             <StackNavigation.Screen
              options={{ title: 'My Bookings' }}
              name="MyBookingScreen"
              component={MyBookingScreen}
            />

            <StackNavigation.Screen
              options={{ title: 'Consultation Report' }}
              name="ReportPay"
              component={ReportPay}
            />

            <StackNavigation.Screen
              options={{ title: 'Appointment' }}
              name="BookAppointment"
              component={BookAppointment}
            />

             <StackNavigation.Screen
              options={{ title: 'Ask Your Question' }}
              name="AskYourQuestion"
              component={AskYourQuestion}
            />

            <StackNavigation.Screen
              options={{ title: 'Review Your Question' }}
              name="ReviewYourQuestion"
              component={ReviewYourQuestion}
            />
            <StackNavigation.Screen
              options={{ title: 'Payment with Paypal' }}
              name="Paypal"
              component={Paypal}
            />
              <StackNavigation.Screen
              options={{ title: 'Payment with Paypal' }}
              name="ConsultationPaypal"
              component={ConsultationPaypal}
            />
             <StackNavigation.Screen
              options={{ title: 'Payment with Paypal' }}
              name="ServicesPaypal"
              component={ServicesPaypal}
            />
            <StackNavigation.Screen
              options={{ title: 'Payment with Paypal' }}
              name="ConsultationReportPaypal"
              component={ConsultationReportPaypal}
            />
        </>
      ) : (
        <>
        <StackNavigation.Screen
          name="SplashScreen"
          component={SplashScreen}
          options={{ headerShown: false }}
        />
        <StackNavigation.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
        </>
      )}
    </StackNavigation.Navigator>
  );
};

export default Stack;
