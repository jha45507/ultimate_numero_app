import React, { useCallback, useRef } from 'react';
import { WebView } from 'react-native-webview';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
//import { useNavigation } from '@react-navigation/native';

const ConsultationPaypal = ({ route,navigation }) => {
    const url = route.params?.url;
    //const navigation = useNavigation();
    const webViewRef = useRef(null);
    console.log('ConsultationPayPal URL:', url);

    // const handleShouldStartLoadWithRequest = (navState) => {
    //     const url = navState.url;
    //     const query = url.split("?")[1].split("&")
    //     const category = query[0].split("=")[1]
    //     const id = query[1].split("=")[1];
        
    //     if (url.includes('/success')) {
    //         if (category && id) {
    //             navigation.navigate('AskQuesPaymentStatus', { id: id, category: category })
    //             return false;
    //         }
    //     }
    //     return true;
    // };
    

    const handleShouldStartLoadWithRequest = (navState) => {
    const url = navState.url;

        if (!url.includes('/success')) return true;

        const queryString = url.split('?')[1];
        if (!queryString) return true;

        const queryParts = queryString.split('&');
        if (queryParts.length < 2) return true;

        const category = queryParts[0].split('=')[1];
        const id       = queryParts[1].split('=')[1];
        console.log("print-category",category);
        console.log("print-id",id);


        if (category && id) {
            navigation.navigate('ConsultationPaymentStatus', { id, category });
            return false;
        }

        return true;
    };

    if (!url) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#000" />
            </View>
        );
    }

    return (
        <WebView
            ref={webViewRef}
            source={{ uri: url }}
            javaScriptEnabled={true}
            startInLoadingState={true}
            domStorageEnabled={true}
            // cacheEnabled={false}
            // incognito={true}
            //mixedContentMode="always"
            originWhitelist={['*']}
            onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
            renderLoading={() => (
                <View style={styles.centered}>
                    <ActivityIndicator size="large" color="#000" />
                </View>
            )}
        />
    );
};

const styles = StyleSheet.create({
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default ConsultationPaypal;