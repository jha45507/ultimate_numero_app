// import React, { useRef } from 'react';
// import { WebView } from 'react-native-webview';
// import { ActivityIndicator, View, StyleSheet } from 'react-native';
// import axios from 'axios';
// import { API } from '@env';
// import { userToken } from '../utils/userToken';

// const ServicesPaypal = ({ route, navigation }) => {
//    const url = route.params?.url;
//    const webViewRef = useRef(null);
//    console.log('PayPal URL:', url);

 
//      const handleShouldStartLoadWithRequest = (navState) => {
//      const url = navState.url;
 
//          if (!url.includes('/success')) return true;
 
//          const queryString = url.split('?')[1];
//          if (!queryString) return true;
 
//          const queryParts = queryString.split('&');
//          if (queryParts.length < 2) return true;
 
//        //  const category = queryParts[0].split('=')[1];
//          const id       = queryParts[1].split('=')[1];
//          //console.log("print-category",category);
//          console.log("print-id",id);
 
 
//         //  if (category && id) {
//         //      navigation.navigate('AskQuesPaymentStatus', { id, category });
//         //      return false;
//         //  }
//        if (id) {   
//           navigation.navigate("ReportPaymentStatus",{id});
//           return false; 
//         }
 
//          return true;
//      };
 
//      if (!url) {
//          return (
//              <View style={styles.centered}>
//                  <ActivityIndicator size="large" color="#000" />
//              </View>
//          );
//      }
     
 
//      return (
//          <WebView
//              ref={webViewRef}
//              source={{ uri: url }}
//              javaScriptEnabled={true}
//              startInLoadingState={true}
//              domStorageEnabled={true}
//              // cacheEnabled={false}
//              // incognito={true}
//              //mixedContentMode="always"
//              originWhitelist={['*']}
//              onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
//              renderLoading={() => (
//                  <View style={styles.centered}>
//                      <ActivityIndicator size="large" color="#000" />
//                  </View>
//              )}
//          />
//      );


// };

// export default ServicesPaypal;


// const styles = StyleSheet.create({
//  loader:{
//    flex:1,
//    justifyContent:'center',
//    alignItems:'center'
//  }
// });


// import React, { useRef, useCallback } from 'react';
// import { WebView } from 'react-native-webview';
// import { ActivityIndicator, View, StyleSheet } from 'react-native';

// const ServicesPaypal = ({ route, navigation }) => {

//   const url = route.params?.url;
//   const webViewRef = useRef(null);

//   console.log("Paypal URL:", url);


//   // Inject JS → Read JSON silently
//   const injectedJS = `
//     setTimeout(() => {
//       const text = document.body.innerText;
//       window.ReactNativeWebView.postMessage(text);
//     }, 0);
//     true;
//   `;


//   // Detect redirect URL
//   const handleNavigation = useCallback((navState) => {

//     const currentUrl = navState.url;

//     console.log("Redirect URL:", currentUrl);

//     if (currentUrl.includes("report-payment")) {

//       const queryString = currentUrl.split('?')[1];

//       if (!queryString) return true;

//       const params = new URLSearchParams(queryString);

//       const id = params.get("id");
//       const country = params.get("country");

//       if (id) {

//         navigation.replace("ReportPaymentStatus", {
//           id,
//           country
//         });

//         return false;
//       }

//     }

//     return true;

//   }, [navigation]);


//   // Detect JSON response
//   const handleMessage = (event) => {

//     const text = event.nativeEvent.data;

//     console.log("Response Text:", text);

//     try {

//       const jsonStart = text.indexOf('{');
//       const jsonEnd = text.lastIndexOf('}') + 1;

//       const jsonString = text.substring(jsonStart, jsonEnd);

//       const response = JSON.parse(jsonString);

//       console.log("Parsed Response:", response);

//       if (response?.success) {

//         navigation.replace("ReportPaymentStatus", {
//           data: response.data
//         });

//       }

//     } catch (e) {

//       console.log("Parse Error:", e);

//     }

//   };


//   if (!url) {
//     return (
//       <View style={styles.centered}>
//         <ActivityIndicator size="large" color="#000"/>
//       </View>
//     );
//   }


//   return (

//     <WebView
//       ref={webViewRef}
//       source={{ uri: url }}
//       javaScriptEnabled={true}
//       domStorageEnabled={true}
//       startInLoadingState={true}
//       originWhitelist={['*']}

//       injectedJavaScript={injectedJS}
//       onMessage={handleMessage}

//       onShouldStartLoadWithRequest={handleNavigation}

//       renderLoading={() => (
//         <View style={styles.centered}>
//           <ActivityIndicator size="large" color="#000"/>
//         </View>
//       )}

//     />

//   );

// };

// export default ServicesPaypal;


// const styles = StyleSheet.create({
//   centered:{
//     flex:1,
//     justifyContent:'center',
//     alignItems:'center'
//   }
// });

// import React, { useRef, useCallback, useState } from 'react';
// import { WebView } from 'react-native-webview';
// import { ActivityIndicator, View, StyleSheet } from 'react-native';

// const ServicesPaypal = ({ route, navigation }) => {

//   const url = route.params?.url;
//   const type = route.params?.type;

//   const webViewRef = useRef(null);

//   const [loading, setLoading] = useState(true);
//   const [hideWebview, setHideWebview] = useState(false);


//   // Inject JS → Read JSON silently
//   const injectedJS = `
//     setTimeout(() => {
//       const text = document.body.innerText;
//       window.ReactNativeWebView.postMessage(text);
//     }, 0);
//     true;
//   `;


//   // Detect redirect URL
//   const handleNavigation = useCallback((navState) => {

//     const currentUrl = navState.url;

//     if (currentUrl.includes("report-payment")) {

//       setHideWebview(true);

//       const queryString = currentUrl.split('?')[1];

//       if (!queryString) return true;

//       const params = new URLSearchParams(queryString);

//       const id = params.get("id");
//       const country = params.get("country");

//       if (id) {

//         if(type === "report"){
//           navigation.replace("ReportPaymentStatus", {
//             id,
//             country
//           });
//         }

//         if(type === "subscription"){
//           navigation.replace("SubscriptionStatus", {
//             id,
//             country
//           });
//         }

//         if(type === "videoPay"){
//           navigation.replace("VideoEnrollPaymentStatus", {
//             id,
//             country
//           });
//         }

//         return false;
//       }

//     }

//     return true;

//   }, [navigation, type]);


//   // Detect JSON response
//   const handleMessage = (event) => {

//     const text = event.nativeEvent.data;

//     try {

//       const jsonStart = text.indexOf('{');
//       const jsonEnd = text.lastIndexOf('}') + 1;

//       const jsonString = text.substring(jsonStart, jsonEnd);

//       const response = JSON.parse(jsonString);

//       if (response?.success) {

//         setHideWebview(true);

//         if(type === "report"){
//           navigation.replace("ReportPaymentStatus", {
//             data: response.data
//           });
//         }

//         if(type === "subscription"){
//           navigation.replace("SubscriptionStatus", {
//             data: response.data
//           });
//         }

//         if(type === "videoPay"){
//           navigation.replace("VideoEnrollPaymentStatus", {
//             data: response.data
//           });
//         }

//       }

//     } catch (e) {}

//   };


//   if (!url) {
//     return (
//       <View style={styles.centered}>
//         <ActivityIndicator size="large" color="#000"/>
//       </View>
//     );
//   }


//   return (

//     <View style={{flex:1}}>

//       {/* Loader Overlay */}
//       {(loading || hideWebview) && (
//         <View style={styles.loader}>
//           <ActivityIndicator size="large" color="#000"/>
//         </View>
//       )}

//       {!hideWebview && (
//         <WebView
//           ref={webViewRef}
//           source={{ uri: url }}
//           javaScriptEnabled={true}
//           domStorageEnabled={true}
//           startInLoadingState={true}
//           originWhitelist={['*']}

//           injectedJavaScript={injectedJS}

//           onMessage={handleMessage}

//           onLoadEnd={()=>setLoading(false)}

//           onShouldStartLoadWithRequest={handleNavigation}
//         />
//       )}

//     </View>

//   );

// };

// export default ServicesPaypal;


// const styles = StyleSheet.create({

//   centered:{
//     flex:1,
//     justifyContent:'center',
//     alignItems:'center'
//   },

//   loader:{
//     position:'absolute',
//     top:0,
//     left:0,
//     right:0,
//     bottom:0,
//     justifyContent:'center',
//     alignItems:'center',
//     backgroundColor:'#fff',
//     zIndex:10
//   }

// });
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