import React, { useRef } from 'react';
import { WebView } from 'react-native-webview';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Paypal = ({ route }) => {
    const url = route.params?.url;
    const navigation = useNavigation();
    const webViewRef = useRef(null);
    console.log('check-url',url);

    const handleShouldStartLoadWithRequest = (navState) => {
        const url = navState.url;
        const query = url.split("?")[1].split("&")
        const category = query[0].split("=")[1]
        const id = query[1].split("=")[1];
        
        if (url.includes('/success')) {
            // if (category && id) {
            //     navigation.navigate('Response', { id: id, category: category })
            //     return false;
            // }
             navigation.navigate('AskQuesPaymentStatus')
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
            mixedContentMode="always"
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

export default Paypal;