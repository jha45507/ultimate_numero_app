import React, { useRef, useCallback, useState } from 'react';
import { WebView } from 'react-native-webview';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { Colors } from '../common/color';

const ServicesPaypal = ({ route, navigation }) => {

  const url = route.params?.url;
  const type = route.params?.type;

  const webViewRef = useRef(null);

  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);


  // Inject JS → Read JSON silently
  const injectedJS = `
    setTimeout(function(){
      try{
        var text = document.body.innerText;
        window.ReactNativeWebView.postMessage(text);
      }catch(e){}
    },0);
    true;
  `;


  // Detect redirect URL
  const handleNavigation = useCallback((navState) => {

    const currentUrl = navState.url;

    console.log("URL:",currentUrl);

    if (currentUrl.includes("report-payment")) {

      setProcessing(true);

      const queryString = currentUrl.split('?')[1];

      if (!queryString) return true;

      const params = new URLSearchParams(queryString);

      const id = params.get("id");
      const country = params.get("country");


      if (id) {

        setTimeout(()=>{

          if(type === "report"){
            navigation.replace("ReportPaymentStatus",{ id,country });
          }

          if(type === "subscription"){
            navigation.replace("SubscriptionStatus",{ id,country });
          }

          if(type === "videoPay"){
            navigation.replace("VideoEnrollPaymentStatus",{ id,country });
          }

          if(type === "orderPayment"){
            navigation.replace("OrderPaymentStatus",{ id,country });
          }

          if(type === "remedyKit"){
            navigation.replace("RemedyKitPaymentStatus",{ id,country });
          }

        },500);

        return false;
      }

    }

    return true;

  }, [navigation, type]);



  // Detect JSON response silently
  const handleMessage = (event) => {

    const text = event.nativeEvent.data;

    try {

      const jsonStart = text.indexOf('{');
      const jsonEnd = text.lastIndexOf('}') + 1;

      const jsonString = text.substring(jsonStart, jsonEnd);

      const response = JSON.parse(jsonString);

      if (response?.success) {

        setProcessing(true);

        setTimeout(()=>{

          if(type === "report"){
            navigation.replace("ReportPaymentStatus",{ data: response.data });
          }

          if(type === "subscription"){
            navigation.replace("SubscriptionStatus",{ data: response.data });
          }

          if(type === "videoPay"){
            navigation.replace("VideoEnrollPaymentStatus",{ data: response.data });
          }

           if(type === "orderPayment"){
            navigation.replace("OrderPaymentStatus",{ data: response.data });
          }
          if(type === "remedyKit"){
            navigation.replace("RemedyKitPaymentStatus",{ data: response.data  });
          }

        },500);

      }

    } catch(e){}

  };


  if (!url) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.primary}/>
      </View>
    );
  }


  return (

    <View style={{flex:1}}>

      {/* Loader */}
      {(loading || processing) && (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={Colors.primary}/>
        </View>
      )}

      <WebView
        ref={webViewRef}

        source={{ uri: url }}

        javaScriptEnabled
        domStorageEnabled

        originWhitelist={['*']}

        injectedJavaScript={injectedJS}

        onMessage={handleMessage}

        onLoadEnd={()=>setLoading(false)}

        onShouldStartLoadWithRequest={handleNavigation}

      />

    </View>

  );

};

export default ServicesPaypal;


const styles = StyleSheet.create({

  centered:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  },

  loader:{
    position:'absolute',
    top:0,
    left:0,
    right:0,
    bottom:0,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'#fff',
    zIndex:10
  }

});