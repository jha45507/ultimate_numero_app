import React, { useContext, useState,useEffect } from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer';
import ProfileScreen from '../screens/profile/Profile';
import Contact from '../screens/profile/Contact';
import { Button } from '../common/input';
import Bottom from './Bottom';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-gesture-handler';
import { Colors } from '../common/color';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from '../common/icons';
import LinearGradient from 'react-native-linear-gradient';
import { ms, verticalScale } from 'react-native-size-matters';
import { AuthContext } from '../functions/AuthContext';
import { fs } from '../common/fontSize';
import HomeScreen from '../screens/HomeScreen';
import DrawerRow from '../common/drawerRow';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser } from '../store/userSlice';
import { H2, Para } from '../common/TestTag';
import ConfirmModal from '../common/confirmModal';
import { CommonActions } from '@react-navigation/native';
import { selectCartItemCount,fetchCart } from '../store/shop/cartSlice';
import { fetchWishlist } from '../store/shop/wishlistSlice';

// Custom header with back arrow
// const getScreenOptions = (navigation, route) => ({
//     headerTitleStyle: {
//         fontSize: fs.l,
//         color: 'black',
//         marginLeft: ms(20)
//     },
//     headerStyle: {
//         backgroundColor: "ghostwhite",
//         height: ms(95)
//     },
//     headerTintColor: Colors.white,
//     // Hide the default drawer toggle (hamburger menu)
//     headerLeft: () => (
//         <TouchableOpacity
//             onPress={() => navigation.goBack()}
//             style={{
//                 marginLeft: ms(15),
//                 padding: ms(5),
//             }}
//         >
//             <Icon
//                 name="arrow-back"
//                 type="Ionicons"
//                 size={ms(24)}
//                 color='black'
//             />
//         </TouchableOpacity>
//     ),
// });

const DrawerNavigation = createDrawerNavigator();

// const DrawerButton = ({ title, onPress, type, name }) => {
//     return (
//         <>
//             <TouchableOpacity onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, marginTop: 25 }}>
//                 <Icon color={Colors.primary} name={name} size={25} type={type} />
//                 <Text style={{ marginLeft: 20, fontSize: 16, fontWeight: 600 }}>{title}</Text>
//             </TouchableOpacity>
//             <View style={{ backgroundColor: Colors.background, height: 1, marginTop: 10, marginHorizontal: 20 }}></View>
//         </>
//     )
// }


const Drawer = ({navigation}) => {
    const { logout } = useContext(AuthContext);
    const user = useSelector(selectUser);
    const activeSubscription = user?.activeSubscription;
    const [openSettings, setOpenSettings] = useState(false);
    const firstLetter = user?.fullName?.trim()?.charAt(0)?.toUpperCase() || 'N';
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const [openMyShop, setOpenMy] = useState(false);
    const cartCount = useSelector(selectCartItemCount);
    const dispatch = useDispatch();  

     useEffect(() => {
        dispatch(fetchCart());
        dispatch(fetchWishlist());   // ← add this
    }, [dispatch]);

    const capitalize = (text) => {
    if (!text) return '';
        return text.charAt(0).toUpperCase() + text.slice(1);
    };

    const handleLogout = async () => {
    await logout();
    navigation.dispatch(
        CommonActions.reset({
        index: 0,
        routes: [{ name: 'Login' }],
        })
    );
    };
   
    return (
        <>
        <DrawerNavigation.Navigator
            // screenOptions={{
            //     headerStyle: {
            //         backgroundColor: 'ghostwhite',
            //         shadowOpacity: 0,
            //         elevation: 2,
            //         height: ms(90)
            //     },
            //     drawerStyle: {
            //         width: '75%'
            //     },
            //     headerTitleStyle: {
            //         fontSize: fs.sl,
            //         color: 'black',
            //         marginLeft: ms(20)
            //     },
            // }}
            screenOptions={() => ({
                    headerStyle: {
                      backgroundColor: Colors.white,
                      elevation: 5, // Android shadow (3D)
                      shadowColor: '#000', // iOS shadow
                      shadowOffset: { width: 0, height: 3 },
                      shadowOpacity: 0.15,
                      shadowRadius: 6,
                      borderBottomWidth: 0,
                    },
                    headerTitleStyle: {fontSize: ms(16),color:Colors.textPurple900,fontWeight:'700'},
                    headerTitleAlign: 'left',
                    headerTintColor: Colors.textPurple900,
                    drawerStyle:{
                        width:'75%'
                    }
                  })}
            drawerContent={(props) => {
            const goToTab = (tabName) => {
                props.navigation.navigate('Tabs', {
                    screen: tabName,
                });
                };
                return (    
                <SafeAreaProvider>
                    {/* <SafeAreaView>
                        <ScrollView>
                            <LinearGradient colors={[Colors.primary, Colors.secondary]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                                <Text style={{ color: "white", fontSize: fs.m, fontWeight: 400, textAlign: 'center', paddingVertical: verticalScale(10) }}>Ultimate Nummerology App</Text>
                            </LinearGradient>
                            <DrawerButton onPress={() => props.navigation.navigate('ProfileScreen')} title="Profile" name="user" type="FontAwesome6" />
                            <DrawerButton onPress={() => props.navigation.navigate('Contact')} title="Contact Us" name="contact-page" type="MaterialIcons" />
                            <GradientButton text="Sign Out" onPress={logout} style={{width:'80%',alignSelf:'center', marginTop:ms(20)}} />
                            <GradientButton text="Settings" onPress={payNow} style={{width:'80%',alignSelf:'center', }} />
                        </ScrollView>
                    </SafeAreaView> */}
                     <SafeAreaView style={{ flex: 1 }}>
                        {/* <ScrollView bounces={false}> */}
                         <Para text={"JC Numero App"} style={{textAlign:'center',color:Colors.textPurple900,fontWeight:'bold',}} />   

                        {/* Header */}
                        <LinearGradient
                            colors={['#7B1FA2', '#9C27B0']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            //style={styles.header}
                        >
                            <View style={styles.profileRow}>
                            {/* <View style={styles.avatar}>
                                <Text style={{ color: '#7B1FA2', fontWeight: 'bold' }}>{capitalize(firstLetter)}</Text>
                            </View> */}
                            <View>
                                <Text style={styles.name}>{capitalize(user?.fullName) || 'N/A' }</Text>
                                <Text style={styles.member}>{user?.activeSubscription ? 'Premium Member' : 'Free Member'}</Text>
                            </View>
                            </View>
                        </LinearGradient>
                         <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
                        {/* Menu Items */}
                        <DrawerRow title="Home" leftIcon="home-outline" onPress={() => goToTab('HomeScreen')}/>
                        <DrawerRow title="Services" leftIcon="cog-outline" onPress={() => goToTab('Services')} />
                        <DrawerRow title="Course" leftIcon="play-circle" leftIconType='Ionicons' onPress={() => navigation.navigate('CoursePage')} />
                        {!activeSubscription && (<DrawerRow title="Pricing" leftIcon="currency-inr" onPress={() => navigation.navigate('PricingPage')} />)}
                        <DrawerRow title="My Profile" leftIcon="account-outline" onPress={() => goToTab('ProfileScreen')} />
                        <DrawerRow title="My Reports" leftIcon="book-open-page-variant"  onPress={() => navigation.navigate('AllUserReports')}/>
                        <DrawerRow title="My Bookings" leftIcon="account"  onPress={() => navigation.navigate('MyBookingScreen')}/> 
                        {/* <DrawerRow title="My Downloads" leftIcon="download-circle"  onPress={() => navigation.navigate('DownloadScreen')}/> */}
                        <DrawerRow title="Contact Us" leftIcon="help-circle-outline"  onPress={() => navigation.navigate('ContactUs')}/>
                        <DrawerRow title="Book Appointment" leftIcon="handshake-o" leftIconType='FontAwesome'  onPress={() => navigation.navigate('BookAppointment')}/>
                        <DrawerRow title="Ask Your Question" leftIcon="person-circle-question" leftIconType='FontAwesome6'  onPress={() => navigation.navigate('AskYourQuestion')}/>
                         {/* <DrawerRow title="Wishlist" leftIcon="heart" leftIconType='FontAwesome6'  onPress={() => navigation.navigate('WishlistScreen')}/> */}
                        {/* <DrawerRow title="Company" leftIcon="office-building-outline" />
                        <DrawerRow title="Chat" leftIcon="chat-outline" />
                        <DrawerRow title="My Reports" leftIcon="file-document-outline" /> */}
                        {/* My Section Accordion */}
                        <DrawerRow
                        title="My Shop"
                        leftIcon="cart"
                        rightIcon={openMyShop ? 'chevron-up' : 'chevron-down'}
                        onPress={() => setOpenMy(!openMyShop)}
                        />

                        {openMyShop && (
                        <View style={styles.accordion}>
                            <DrawerRow
                            leftIcon="heart"
                            leftIconType="FontAwesome"
                            title="My Wishlist"
                            onPress={() => navigation.navigate('WishlistScreen')}
                            />
                            <DrawerRow
                            leftIcon="shopping-bag"
                            leftIconType="Feather"
                            title="My Orders"
                            onPress={() => navigation.navigate('MyOrders')}
                            />
                            <DrawerRow
                            leftIcon="map-marker"
                            leftIconType="FontAwesome"
                            title="My Address"
                            onPress={() => navigation.navigate('MyAddressScreen')}
                            />
                        </View>
                        )}

                        {/* Settings Accordion */}
                        <DrawerRow
                            title="Settings"
                            leftIcon="cog"
                            rightIcon={openSettings ? 'chevron-up' : 'chevron-down'}
                            onPress={() => setOpenSettings(!openSettings)}
                        />

                        {openSettings && (
                            <View style={styles.accordion}>
                                <DrawerRow leftIcon="youtube-subscription" title="Subscription" onPress={() => navigation.navigate('SubscriptionStatusScreen')} />
                                <DrawerRow leftIcon="account-outline" title="Account" onPress={() => navigation.navigate('AccountSetting')} />
                                {/* <DrawerRow leftIconType='MaterialIcons' leftIcon="language" title="Language" />
                                <DrawerRow leftIconType='MaterialIcons' leftIcon="payment" title="Payment" /> */}
                            </View>
                        )}

                        {/* Logout */}
                        <View style={styles.logoutBox}>
                            <DrawerRow
                            title="Logout"
                            leftIcon="logout"
                            onPress={() => setShowLogoutModal(true)}
                            />
                        </View>

                        </ScrollView>
                    </SafeAreaView>
                </SafeAreaProvider>
                );    
            }}
        >
            <DrawerNavigation.Screen
                name="Tabs"
                component={Bottom}
                options={({ route }) => {
                    const routeName = getFocusedRouteNameFromRoute(route) ?? 'HomeScreen';
                    let title;
                    switch (routeName) {
                        case 'HomeScreen':
                            title = 'JC Numero App';
                            break;
                        case 'NumerologyReports':
                            title = 'Numerology Reports';
                            break;
                        case 'ShopScreen':
                            title = 'Shop';
                            break;      
                        // case 'CoursePage':
                        //     title = 'Course';
                        //     break;        
                        case 'ProfileScreen':
                            title = 'Profile';
                            break;
                        default:
                            title = routeName; // fallback title
                    }
                    return { title,
                         // ✅ ADD THIS
                             headerRight: () =>
                             routeName === 'ShopScreen' ? (
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('CartScreen')}
                                    style={{ marginRight: 15 }}
                                >
                                    <View style={{ position: 'relative' }}>
                                        
                                        {/* 🛒 Cart Icon */}
                                        <Icon
                                            name="shopping-cart"
                                            type="Feather"
                                            size={30}
                                            color={Colors.textPurple900}
                                        />

                                        {/* 🔴 Badge */}
                                        {cartCount > 0 && (
                                            <View style={{
                                                position: 'absolute',
                                                right: -6,
                                                top: -4,
                                                backgroundColor: Colors.purple,
                                                borderRadius: 10,
                                                minWidth: 18,
                                                height: 18,
                                                justifyContent: 'center',
                                                alignItems: 'center',
                                                paddingHorizontal: 4,
                                            }}>
                                                <Text style={{
                                                    color: '#fff',
                                                    fontSize: 10,
                                                    fontWeight: '600',
                                                    textAlign:'center'
                                                }}>
                                                   {cartCount > 99 ? '99+' : cartCount}
                                                </Text>
                                            </View>
                                        )}
                                    </View>
                                </TouchableOpacity>
                            ) : null,
                                    };
                                }}
                            />

            {/* <DrawerNavigation.Screen
                name="ProfileScreen"
                component={ProfileScreen}
                options={({ navigation }) => ({
                    title: 'Profile',
                    ...getScreenOptions(navigation)
                })}
            /> */}

            {/* <DrawerNavigation.Screen
                name="Contact"
                component={Contact}
                options={({ navigation }) => ({
                    title: 'Contact Us',
                    ...getScreenOptions(navigation)
                })}
            /> */}
        </DrawerNavigation.Navigator>
        <ConfirmModal
            visible={showLogoutModal}
            title="Logout"
            subtitle="Are you sure you want to logout?"
            onNo={() => setShowLogoutModal(false)}
            onYes={() => {
                setShowLogoutModal(false);
                handleLogout();
               // logout();
            }}
        />
        </>
    )
    
}

export default Drawer
const styles = StyleSheet.create({
  header: {
    // paddingVertical: 25,
    //paddingHorizontal: 20,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    paddingHorizontal: 20,
    paddingVertical: 25,
  },
  avatar: {
    height: 50,
    width: 50,
    borderRadius: 25,
    backgroundColor: '#E1BEE7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
  member: {
    color: '#F3E5F5',
    fontSize: 13,
  },
  accordion: {
    backgroundColor: '#FAFAFA',
    paddingLeft: 20,
  },
  logoutBox: {
    marginTop: 30,
  },
});
