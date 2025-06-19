import { StyleSheet, Dimensions } from "react-native";
// import { Colors } from "../common/Colors";
const screenHeight = Dimensions.get('window').height;
const bannerHeight = screenHeight / 2.3;

export const Style = StyleSheet.create({
    banner: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        height: bannerHeight,
        // marginTop: -150
    },
    home_banner: {
        width: '100%',
        // justifyContent: 'center',
        height: bannerHeight,
    },
    bannerText: {
        fontSize: 24,
        // fontWeight: 400,
        // color: Colors.white,
        // marginTop: 100,
        // paddingHorizontal: 20,
        // textAlign: 'center'
    },
    input: {
        color: 'black',
        borderBottomWidth: 1,
        paddingHorizontal: 100,
        marginVertical: 25,
        paddingHorizontal: 10,
        fontSize: 20,
        textDecorationLine: 'none',
        width: '100%',
        overflow: 'hidden'
    },
    phone_input: {
        // borderBottomColor: Colors.gray,
        borderBottomWidth: 1,
        paddingHorizontal: 100,
        marginVertical: 25,
        paddingHorizontal: 10,
        fontSize: 18,
        // color: Colors.gray,
        textDecorationLine: 'none',
        width: '0%',
    },
    CheckBox: {
        marginHorizontal: 25,
        // color: Colors.gray,
    },
    check: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        marginVertical: 5,
    },
    button: {
        marginHorizontal: 'auto',
        width: '90%',
        height: 45,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 25
    },
    buttonText: {
        color: "white",
        fontSize: 20,
        fontWeight: 'bold',
        letterSpacing: 3
    },
    linkText: {
        textAlign: 'center',
        marginTop: 20
    },
    link: {
        // color: Colors.purple,
        marginHorizontal: 5,
        fontWeight: 600
    },
    para: {
        fontSize: 17,
        marginVertical: 10,
        textAlign: 'justify',
        // color: Colors.gray,
    },
    List_para: {
        fontSize: 16,
        marginVertical: 5,
        textAlign: 'justify',
        // color: Colors.gray,
    },
    heading: {
        fontSize: 22,
        marginVertical: 10,
        // color: Colors.gray,
        textAlign: 'center'
    },
    text_para: {
        fontSize: 17,
        marginVertical: 10,
        textAlign: 'center',
        // color: Colors.gray,
    },
    loshu_box: {
        width: 100,
        height: 50,
        borderRadius: 10,
        margin: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    side_heading: {
        fontSize: 18,
        marginVertical: 10,
        // color: Colors.black,
        fontWeight: 500
    },
    shadowBox: {
        backgroundColor: 'white', // Needed for shadows to show well
        paddingVertical: 15,
        marginVertical: 10,
        borderRadius: 8,
        alignItems: 'center',

        // iOS shadow
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        // Android shadow
        elevation: 5,
    },
    shadowBox_home: {
        backgroundColor: 'white', // Needed for shadows to show well
        paddingVertical: 10,
        marginVertical: 10,
        borderRadius: 8,
        alignItems: 'center',

        // iOS shadow
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,

        // Android shadow
        elevation: 5,
    },
})