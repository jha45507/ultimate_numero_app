import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import Video from 'react-native-video';
import { getDownloadedVideos } from './downloadService';
import { Colors } from '../../common/color';
import { API,VITE_PUBLIC_ASSET } from '@env';
import { ms } from 'react-native-size-matters';

const DownloadScreen = ({ navigation }) => {
  // const [videos, setVideos] = useState([]);
  // const [current, setCurrent] = useState(null);

  // useEffect(() => {
  //   getDownloadedVideos().then(setVideos);
  // }, []);

  //   const formatDuration = (minutes) => {
  //     const hours = Math.floor(minutes / 60);
  //     const mins = minutes % 60;
  //     return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  //   };

  //   const formatDate = (date) => {
  //     return new Date(date).toLocaleDateString('en-US', {
  //       year: 'numeric',
  //       month: 'long',
  //       day: 'numeric'
  //     });
  //   };

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* {current && (
            <View style={styles.videoContainer}>
              <Video
                source={{ uri: `file://${current.localPath}` }}
                style={styles.video}
                controls
                resizeMode="cover"
                paused={false}
                onLoad={() => console.log('Video Loaded')}
                onError={(e) => console.log('Video Error 👉', e)}
                muted={false}
                onPictureInPictureStatusChanged={false}
              />
            </View>
      )}

      <FlatList
        data={videos}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity
            //onPress={() => setCurrent(item)}
             onPress={() => {
              console.log('▶️ Playing downloaded item:', item);
              setCurrent(item);
            }}
            style={{
              padding: 14,
              borderBottomWidth: 1,
              borderColor: '#eee',
            }}
          >
            <View style={styles.row}>
             <Image
                      source={{
                        uri: `${VITE_PUBLIC_ASSET}${item.s3BasePath}/thumbnail.jpg`,
                      }}
                      style={styles.thumbnail}
                      resizeMode="cover"
                      onError={() => {}}
                    />
                 
                            <View style={styles.info}>
                              <Text
                                numberOfLines={1}
                                style={[
                                  styles.title,
                                ]}
                              >
                                {item.order}. {item.title}
                              </Text>
                    
                              <View style={styles.metaRow}>
                                <Text style={styles.duration}>
                                  {formatDuration(item.durationSec)}
                                </Text>
                              </View>
                            </View>
                            </View>
          </TouchableOpacity>
        )}
      /> */}
    </View>
  );
};

export default DownloadScreen;
// const styles = StyleSheet.create({
//   thumbnail: {
//     width: ms(64),
//     height: ms(48),
//     borderRadius: ms(6),
//     backgroundColor: '#E5E7EB',
//   },
//   videoContainer: {
//     width: '100%',
//     height: ms(230),
//     //borderRadius: ms(5),
//     overflow: 'hidden',
//     backgroundColor: 'black',
//   },
//   video: {
//     width: '100%',
//     height: '100%',
//     // height: ms(230),
//     //aspectRatio: 16 / 9,
//     backgroundColor: '#000',
//   },
//     row: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//    thumbnail: {
//     width: ms(64),
//     height: ms(48),
//     borderRadius: ms(6),
//     backgroundColor: '#E5E7EB',
//   },
//   info: {
//     flex: 1,
//     marginHorizontal: ms(10),
//   },
//   title: {
//     fontSize: ms(13),
//     fontWeight: '600',
//     color: Colors.black,
//   },
//   activeTitle: {
//     color: Colors.primary,
//   },
//   metaRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: ms(4),
//   },
//   duration: {
//     fontSize: ms(11),
//     color: Colors.gray,
//     marginRight: ms(8),
//   },
//   badge: {
//     fontSize: ms(11),
//     fontWeight: '600',
//   },
//   free: {
//     color: '#16A34A',
//   },
//   premium: {
//     color: '#EA580C',
//   },
//    centerContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });
