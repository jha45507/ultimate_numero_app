import React, { useEffect, useState, useCallback, useLayoutEffect,useRef } from 'react';
import { Platform,TouchableWithoutFeedback,StatusBar,SafeAreaView,View, StyleSheet, ActivityIndicator, Alert,Pressable ,Text,FlatList, Image,ScrollView, TouchableOpacity,AppState} from 'react-native';
import Wrapper from '../Wrapper';
import { H2, Para } from '../../common/TestTag';
import { Colors } from '../../common/color';
import { moderateScale, ms } from 'react-native-size-matters';
import CourseInfoCard from './common/courseInfoCard';
import { selectUser } from '../../store/userSlice';
// import { useSelector } from 'react-redux';
import { userToken } from '../../utils/userToken';
import axios from 'axios';
import { API,VITE_PUBLIC_ASSET,VITE_AWS_S3_FOLDER_PATH } from '@env';
import { createOrderAndMakePayment } from '../../functions/Payment';
import Icon from '../../common/icons';
import CommonCard from '../../common/commonCard';
import Video from 'react-native-video';
import { Button } from '../../common/input';
import SubscriptionModal from './common/courseModal';
import CourseSubscriptionModal from './common/courseModal';
import Orientation from 'react-native-orientation-locker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { downloadVideo } from '../myDownloads/downloadService';

import { useDispatch, useSelector } from 'react-redux';
import { saveProgress,clearProgress } from '../../store/videoPlayerSlice';

const awsURL = VITE_PUBLIC_ASSET + VITE_AWS_S3_FOLDER_PATH;



const CourseDetails = ({route,navigation}) => {
   //const course  = route.course || null;
    const slug = route?.params?.slug;
    const course = route?.params?.data;
    // console.log('Received Slug 👉', slug);
    // console.log('Received Course Data 👉', course);

    const [courseData, setCourseData] = useState(course);
    const [enrollmentDetails, setEnrollmentDetails] = useState(null);
    const [videos, setVideos] = useState([]);
    const [currentVideo, setCurrentVideo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [paymentLoading, setPaymentLoading] = useState(false);
    const [showSubscriptionAlert, setShowSubscriptionAlert] = useState(false);
    const user = useSelector(selectUser);
    const [collapsed, setCollapsed] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [showOverlay, setShowOverlay] = useState(false);
    
    const [resumePosition, setResumePosition] = useState(0);
    const [videoLoading, setVideoLoading] = useState(true);
    const [canShowControls, setCanShowControls] = useState(false);

    const [isPaused, setIsPaused] = useState(true); //for not autoplay

    const dispatch = useDispatch();
    const videoRef = useRef(null);

    const isIndian = String(user?.countryCode) === '91';
    const currency = isIndian ? 'INR' : 'USD';
    const currencySymbol = isIndian ? '₹' : '$';

    const progressMap = useSelector(
    state => state.videoPlayer.progressByVideoId
  );

   /* 🔹 OPTIMISATION REFS */
  const lastPositionRef = useRef(0);
  const durationRef = useRef(0);
  const hasRestoredRef = useRef(false);
  const appStateRef = useRef(AppState.currentState);

  /* ================= FETCH SAVED PROGRESS ================= */
  useEffect(() => {
    if (!currentVideo?._id) return;

    const saved = progressMap[currentVideo._id];
    const pos = saved?.position ?? 0;

    console.log(
      `📥 REDUX FETCH → ${currentVideo.title} @ ${pos}s`
    );

    setResumePosition(pos);
    hasRestoredRef.current = false;
    setVideoLoading(true);
    setCanShowControls(false);   
    setIsPaused(true); // 👈 VERY IMPORTANT for not autoplay
  }, [currentVideo,progressMap]);

  /* ================= SAVE PROGRESS ================= */
  const persistProgress = useCallback(
    (reason = 'unknown') => {
      if (!currentVideo?._id) return;

      const position = Math.floor(lastPositionRef.current);
      const duration = Math.floor(durationRef.current);

      if (position <= 0) return;

      dispatch(
        saveProgress({
          videoId: currentVideo._id,
          position,
          duration,
        })
      );

      console.log(
        `💾 SAVED (${reason}) → ${currentVideo.title} @ ${position}s`
      );
    },
    [currentVideo]
  );

  /* ================= APP BACKGROUND ================= */
  useEffect(() => {
    const sub = AppState.addEventListener('change', nextState => {
      if (
        appStateRef.current === 'active' &&
        nextState.match(/inactive|background/)
      ) {
        persistProgress('app-background');
      }
      appStateRef.current = nextState;
    });

    return () => sub.remove();
  }, [persistProgress]);

  /* ================= UNMOUNT ================= */
  useEffect(() => {
    return () => {
      persistProgress('screen-unmount');
      Orientation.lockToPortrait();
      StatusBar.setHidden(false);
    };
  }, [persistProgress]);


    // const overlayTimerRef = useRef(null);

    // const [downloadedVideos, setDownloadedVideos] = useState({});
    // const [downloadingVideoId, setDownloadingVideoId] = useState(null);


    // const handleDownloadVideo = async (video) => {
    //   if (downloadedVideos[video._id]) {
    //     navigation.navigate('DownloadScreen');
    //     return;
    //   }

    //   try {
    //     setDownloadingVideoId(video._id);

    //     const path = await downloadVideo(video);

    //     console.log('✅ Saved at:', path);

    //     setDownloadedVideos(prev => ({
    //       ...prev,
    //       [video._id]: true,
    //     }));

    //     // 👉 Navigate after success
    //   //navigation.navigate('DownloadScreen');

    //   } catch (err) {
    //     Alert.alert('Download failed');
    //     console.log(err);
    //   } finally {
    //     setDownloadingVideoId(null);
    //   }
    // };



    // useEffect(() => {
    //   const loadDownloads = async () => {
    //     const data = await AsyncStorage.getItem('DOWNLOADED_VIDEOS');
    //     if (!data) return;

    //     const parsed = JSON.parse(data);
    //     const map = {};

    //     parsed.forEach(v => {
    //       map[v._id] = true;
    //     });

    //     setDownloadedVideos(map);
    //   };

    //   loadDownloads();
    // }, []);


   

    /* ================= HEADER CONTROL ================= */
    useLayoutEffect(() => {
        navigation.setOptions({
          headerShown: !isFullscreen,
        });
    }, [isFullscreen]);

     /* ================= FULLSCREEN TOGGLE ================= */
    const toggleFullscreen = useCallback(() => {
      if (isFullscreen) {
        Orientation.lockToPortrait();
        StatusBar.setHidden(false);
      } else {
        Orientation.lockToLandscapeLeft();
        StatusBar.setHidden(true);
      }
      setIsFullscreen(prev => !prev);
    }, [isFullscreen]);


    /* ================= OVERLAY TOGGLE (NO TIMER) ================= */
    const toggleOverlay = useCallback(() => {
      setShowOverlay(prev => !prev);
    }, []);

    /* ================= CLEANUP ================= */
    useEffect(() => {
      return () => {
        Orientation.lockToPortrait();
        StatusBar.setHidden(false);
      };
    }, []);


    // const toggleFullscreen = () => {
    //   if (isFullscreen) {
    //       Orientation.lockToPortrait();
    //       StatusBar.setHidden(false);
    //   } else {
    //       Orientation.lockToLandscapeLeft();
    //       StatusBar.setHidden(true);
    //   }
    //   setIsFullscreen(!isFullscreen);
    // };

    // const showOverlayTemporarily = useCallback(() => {
    //   setShowOverlay(true);

    //   if (overlayTimerRef.current) {
    //     clearTimeout(overlayTimerRef.current);
    //   }

    //   overlayTimerRef.current = setTimeout(() => {
    //     setShowOverlay(false);
    //   }, 3000);
    // }, []);

    // useEffect(() => {
    //   return () => {
    //     if (overlayTimerRef.current) {
    //       clearTimeout(overlayTimerRef.current);
    //     }
    //   };
    // }, []);

    // useEffect(() => {
    //     return () => {
    //       Orientation.lockToPortrait();
    //       StatusBar.setHidden(false);
    //     };
    // }, []);



    useEffect(() => {
      fetchCourseDetails();
    }, [slug]);

    const fetchCourseDetails = async () => {
      //setLoading(true);
        try {
          setLoading(true);

          const headers = await userToken();
          const {data} = await axios.get(`${API}courses/slug/` + slug, { headers });
          
          const course = data?.data || null;

          if (data.success) {

            setVideos(course.videos || []);
            setCourseData(course.courseData || course);
            setEnrollmentDetails(course.enrollmentDetails || null);


            // Set initial video - first free video or first video if no free videos
            const freeVideos = course.videos.filter(v => v.isFree);
            const initialVideo = freeVideos?.length > 0 ? freeVideos[0] : course.videos[0];
            setCurrentVideo(initialVideo);
          } else {
            navigation.navigate('CoursePage');
            // navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'CoursePage' } }); // Redirect to course list if course not found
          }
      
        } catch (error) {
          console.error('Error fetching courses:', error);
        } finally {
          setLoading(false);
        }
    };


    const handleVideoClick = (video) => {
      if (!video.isFree && !enrollmentDetails && !courseData.isEnrolled) {
        // Show subscription alert for premium videos
        setShowSubscriptionAlert(true);
        return;
      }
      setCurrentVideo(video);
      setShowOverlay(false); 
    };

    const formatDuration = (minutes) => {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
    };

    const formatDate = (date) => {
      return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    };

    const handlePayment = async () => {
      try {

        //Check User logged in or not. | User will always be logged in here. But still in case.
        if (!user._id) {
          Alert.alert("Please login to proceed.")
          navigation.navigate('Login')
          return;
        }

        setPaymentLoading(true);

        // Proceed with payment processing
        const paymentData = {
          amount: course.price?.[currency] || 0,
          notes: ["course"],
          platform: "mobile",
        }

        const userData = {
          userInputs: {},
          courseId: course._id,
        }

        //const callbackUrl = `${API}enrollments/verify-payment`;

        // Call payment API
        await createOrderAndMakePayment(paymentData, userData, user, "videoPay",navigation);
        //await createOrderAndMakePayment(paymentData, userData, user, callbackUrl, "report",navigation);

      } catch (error) {
        console.log(error.message);
        Alert.alert("Error processing payment. Please try again.");
        setPaymentLoading(false);
      } finally {
        setPaymentLoading(false);
      }
    }

    if (loading) {
      return (
        <Wrapper backgroundColor="white">
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color={Colors.primary} />
            <Para text={'Loading courses...'} />
          </View>
        </Wrapper>
      );
    }

    if (!courseData) {
      return (
        <Wrapper backgroundColor="white">
          <View style={styles.centerContainer}>
            <H2 text={'Course Not Found'} />
            <Button containerStyle={{width:200}} text={"Back to Courses"} onPress={() => navigation.navigate('CoursePage')}/>
            {/* <Button containerStyle={{width:200}} text={"Back to Courses"} onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'CoursePage' } })}/> */}
          </View>
        </Wrapper>
      );
    }

    return (
      <View style={{ flex: 1, }}>
          {currentVideo ? (
           <TouchableWithoutFeedback onPress={toggleOverlay}>
            <View style={isFullscreen ? styles.fullscreenContainer : styles.videoContainer}>
              <Video
                ref={videoRef}
                //repeat={true}
                source={{uri: currentVideo ? `${awsURL}/courses/loshugrid/${currentVideo.s3BasePath}/stream/master.m3u8` : null}}
                //uri: currentVideo?.videoUrl?.startsWith('http') ? currentVideo.videoUrl : `${VITE_PUBLIC_ASSET}${currentVideo.videoUrl}`,}}
                //style={styles.video}
                style={isFullscreen ? styles.videoFullscreen : styles.video}
                //controls
                resizeMode="cover"
                //paused={true}
                //paused={!canShowControls}   // 👈 auto-play only AFTER ready
                paused={isPaused} //for not autoplay
                controls={canShowControls}  // 👈 controls only when safe
                muted={false}
                onLoad={(meta) => {durationRef.current = meta.duration;}}
                onLoadStart={() => {console.log('⏳ Video load start');
                // setVideoLoading(true);
                // setCanShowControls(false);
                 if (!hasRestoredRef.current) {
                    setVideoLoading(true);
                    setCanShowControls(false);
                  }
                }}
                onReadyForDisplay={() => {
                  if (!hasRestoredRef.current) {
                    videoRef.current?.seek(resumePosition);
                    hasRestoredRef.current = true;
                    console.log(
                      `▶️ SEEKED TO ${resumePosition}s`
                    );
                  }
                   // small delay ensures seek is applied before UI shows
                  setTimeout(() => {
                    setVideoLoading(false);
                    setCanShowControls(true);
                  }, 300);
                  //setVideoLoading(false);
                }}
                onProgress={p => {
                  lastPositionRef.current = p.currentTime;
                  //durationRef.current = p.seekableDuration;
                }}

                onEnd={() => {
                  console.log("🔁 RESTARTING VIDEO");
                  dispatch(clearProgress(currentVideo._id));
                  console.log(`✅ COMPLETED → ${currentVideo.title}`);

                   // 👇 Instant restart without reload
                  videoRef.current?.seek(0);
                  setIsPaused(false); // auto play again
                  
                  //setIsPaused(true); //for not autoplay
                }}
                onPictureInPictureStatusChanged={false}
                poster={currentVideo ? `${awsURL}/courses/loshugrid/${currentVideo.s3BasePath}/thumbnail.jpg` : null}
              />

              {/* 🔹 LOADER UI */}
              {videoLoading && (
                <View style={styles.videoLoader}>
                  <ActivityIndicator size="large" color="#fff" />
                  {/* <Text style={styles.loaderText}>
                    Loading video…
                  </Text> */}
                </View>
              )}
              {showOverlay && canShowControls && (
                <TouchableOpacity onPress={toggleFullscreen} style={[styles.fullscreenBtn,{bottom: isFullscreen ? 55 : 35,right: isFullscreen ? 35: 10}]}>
                  <Icon name={isFullscreen ? 'minimize' : 'maximize'} type="Feather" size={20} color="#fff"/>
                </TouchableOpacity>
              )}
              {Platform.OS === 'android' && (
                <>
                  {showOverlay || canShowControls && (
                    <TouchableOpacity onPress={toggleFullscreen} style={[styles.fullscreenBtn,{top: isFullscreen ? 20 : 10,right: isFullscreen ? 50: 10}]}>
                      <Icon name={isFullscreen ? 'minimize' : 'maximize'} type="Feather" size={20} color="#fff"/>
                    </TouchableOpacity>
                  )}
              </>
              )}
              {/* 🔹 Title Overlay */}
                {currentVideo?.title && (
                  <View style={isFullscreen ? styles.titleWrapperFull :styles.titleWrapper}>
                    <Text numberOfLines={1} style={styles.titleText}>
                      {currentVideo.order}. {currentVideo.title}
                    </Text>
                  </View>
                )}
            </View>
           </TouchableWithoutFeedback>
          ) : (
            <Para text="Select a video to play" />
          )}
        {/* </CommonCard> */}
        {!isFullscreen && (
        <SafeAreaView style={{ flex: 1 }}>

        <ScrollView showsVerticalScrollIndicator={false} nestedScrollEnabled={true} bounces={false}>
          {/* Course Info */}
          <CommonCard containerStyle={{marginTop: moderateScale(0),borderRadius: moderateScale(0),paddingVertical: moderateScale(10),}}>
                {/* Header - Always Visible */}
                <Pressable  onPress={() => setCollapsed(!collapsed)}>

                  <View style={styles.headerRow} >
                    <H2 text={course?.title || 'Not Available'} style={{color:Colors.black}} />
                    <Icon name={collapsed ? 'chevron-up' : 'chevron-down'} size={24} color={Colors.text} type={"Feather"}/>
                  </View>
          
                  <View style={[styles.rowBetween,{marginTop:ms(5)}]}>
                    <Para style={{marginVertical: moderateScale(0)}} text={`By: ${course?.author || 'JC Chaudhry Sir'}`} />
                    <Para style={{marginVertical: moderateScale(0)}} text={`Updated ${formatDate(courseData.updatedAt)}`} />
                  </View>

                  <Para style={{marginVertical: moderateScale(0),fontWeight:'500',}} text={`Duration: ${formatDuration(courseData.courseDuration)}`} />
                  <Para style={{marginVertical: moderateScale(5),}}  text={`Tap to ${collapsed ? "collapse" : "expand"} course details`}/>

                </Pressable>
                
          
                {collapsed && (
                  <>
                    {/* Description */}
                    <Para text= {courseData.longDescription || courseData.description} />
          
                    {/* What you'll learn */}
                    {courseData.whatYouWillLearn && (
                      <>
                        <H2 text="What You'll Learn" style={{ marginTop: ms(10) }} />
                        {courseData.whatYouWillLearn.map((item, index) => (
                          <View key={index} style={styles.learnRow}>
                              <Icon name="check-circle" type={"FontAwesome"} size={20} color={Colors.textGreen600} />
                              <Para style={{marginLeft: ms(10),fontWeight:'500',marginVertical:moderateScale(0)}} text={item} />
                          </View>
                        ))}
                      </>
                      )}
          
                    {/* Bottom Stats */}
                    {/* Course Stats */}
                    <View style={styles.statsRow}>
                      <View style={styles.statBox}>
                        <H2 text={videos?.length} style={styles.statNumber} />
                        <Para style={{marginVertical: moderateScale(0),}} text="Videos" />
                      </View>
          
                      <View style={styles.statBox}>
                        <H2 text={courseData.rating} style={styles.statNumber} />
                        <Para style={{marginVertical: moderateScale(0),}} text="Rating" />
                      </View>
                        {enrollmentDetails && (
                        <>
                        <View style={styles.statBox}>
                          <H2 text={`${enrollmentDetails.progress || 0}%`} style={styles.statNumber} />
                        <Para style={{marginVertical: moderateScale(0),}} text="Progress" />
                        
                        </View>
                        </>
                      )}
                      {enrollmentDetails?.expiryDate && (
                        <>
                        <View style={styles.statBox}>
                        <H2 text={Math.ceil((new Date(enrollmentDetails.expiryDate) - new Date()) / (1000 * 60 * 60 * 24))} />
                        <Para style={{marginVertical: moderateScale(0),}} text="Days Left" />
                        </View>
                        </>
                      )}
                    </View>
                  </>
                )}
          </CommonCard>
      
          {/* Video List Sidebar */}
          <CommonCard text={"Course Content"} textColor={{color:Colors.black}} containerStyle={{marginTop: moderateScale(5),paddingVertical: moderateScale(5),borderRadius: moderateScale(0),}}>
            <View style={{marginTop:ms(20),marginBottom:40}}>
              {videos
                ?.sort((a, b) => a.order - b.order)
                ?.map((video) => (
                  <VideoListItem
                    key={video._id || video.order}
                    video={video}
                    isActive={currentVideo?.order === video.order}
                    onPress={handleVideoClick}
                    isLocked={
                      !video.isFree &&
                      !enrollmentDetails &&
                      !courseData.isEnrolled
                    }
                    // isDownloaded={downloadedVideos[video._id]}
                    // isDownloading={downloadingVideoId === video._id}
                    // onDownload={handleDownloadVideo}
                  />
                ))}
            </View>
          </CommonCard>
        </ScrollView>
      
        {!enrollmentDetails && !courseData.isEnrolled && (
            <CommonCard containerStyle={{marginTop: moderateScale(0),paddingVertical: moderateScale(0),borderRadius: moderateScale(0),}}>
              {/* Price */}
              <View style={styles.bottomRow}>
                <Text style={styles.ratingText}>Price:</Text>
                <View style={styles.priceRow}>
                  <Text style={styles.price}>{currencySymbol}{course.price?.[currency] || "FREE"}</Text>
                    {course.originalPrice && (
                      <Text style={styles.oldPrice}>{currencySymbol}{course.originalPrice?.[currency]}</Text>
                    )}
                </View>
              </View>

              {/* Validity */}
              <View style={styles.bottomRow}>
                <Text style={styles.ratingText}>Validity:</Text>
                <Text style={[styles.oldPrice,{textDecorationLine: 'none',}]}>{course.validity ? `${course.validity} Days` : "Lifetime Access"}</Text>
              </View>

              {/* Buy button */}
              <Button text={paymentLoading ? "Processing..." : "Buy Now"} onPress={handlePayment}/>
              <Para text={`🔒 Secure payment`} style={{textAlign:"center",marginBottom:20}}/>
          </CommonCard>
        )} 
        </SafeAreaView>
        )}

      
        <CourseSubscriptionModal
          visible={showSubscriptionAlert}
          course={courseData}
          loading={paymentLoading}
          onClose={() => setShowSubscriptionAlert(false)}
          onBuy={() => {
            handlePayment();
            setShowSubscriptionAlert(false);
          }}
        />
      </View>
    );
};

const VideoListItem = ({ video, isActive, onPress, isLocked, isDownloaded,
  // isDownloading,
  // onDownload,
}) => {
  const formatDuration = (seconds = 0) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Pressable
      //disabled={isLocked}
      // onPress={() => onPress(video)}\
      onPress={() => {
        if (isLocked) {
          onPress(video); // this will open modal
        } else {
          onPress(video); // this will play video
        }
      }}
      style={[
        styles.container,
        isActive && styles.activeContainer,
        isLocked && styles.lockedContainer,
      ]}
    >
      <View style={styles.row}>
        {/* Thumbnail */}
        <Image
          source={{
            uri: `${awsURL}/courses/loshugrid/${video.s3BasePath}/thumbnail.jpg`,
          }}
          style={styles.thumbnail}
          resizeMode="cover"
          onError={() => {}}
        />

        {/* Info */}
        <View style={styles.info}>
          <Text
            numberOfLines={1}
            style={[
              styles.title,
              isActive && styles.activeTitle,
            ]}
          >
            {video.order}. {video.title}
          </Text>

          <View style={styles.metaRow}>
            <Text style={styles.duration}>
              {formatDuration(video.durationSec)}
            </Text>

            <Text
              style={[
                styles.badge,
                video.isFree ? styles.free : styles.premium,
              ]}
            >
              {video.isFree ? 'Free' : 'Premium'}
            </Text>
          </View>
        </View>

        {/* Right Icon */}
        {isLocked ? (
          <Icon
            name="lock"
            type="Feather"
            size={18}
            color={Colors.gray}
          />
        ) : isActive ? (
          <Icon
            name="play-circle"
            type="Feather"
            size={20}
            color={Colors.primary}
          />
        ) : null}
         {/* {isLocked ? (
          <Icon
            name="lock"
            type="Feather"
            size={18}
            color={Colors.gray}
          />
        ) : (
          <TouchableOpacity>
            <Icon
            name="download"
            type="Feather"
            size={20}
            color={Colors.primary}
          />
          </TouchableOpacity>
          
        )} */}

        {/* for download UI */}
        {/* {isLocked ? (
            <Icon
              name="lock"
              type="Feather"
              size={18}
              color={Colors.gray}
            />
          ) : (
            <TouchableOpacity
              onPress={() => onDownload(video)}
              disabled={isDownloading}
            >
              {isDownloaded ? (
                // <TouchableOpacity onPress={()=> navigation.navigate("DownloadScreen")}>
                <Icon
                  name="check-circle"
                  type="Feather"
                  size={20}
                  color={Colors.textGreen600}
                />
                // </TouchableOpacity>
              ) : isDownloading ? (
                <ActivityIndicator size="small" color={Colors.primary} />
              ) : (
                <Icon
                  name="download"
                  type="Feather"
                  size={20}
                  color={Colors.primary}
                />
              )}
            </TouchableOpacity>
          )} */}

      </View>
    </Pressable>
  );
};

export default CourseDetails;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: ms(16),
    padding: ms(16),
    marginTop: ms(20),
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems:'center'
    //marginTop: ms(10),
  },

  collapseText: {
    color: Colors.gray,
    marginTop: ms(6),
  },

  description: {
    marginTop: ms(14),
    lineHeight: ms(22),
  },

  learnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: ms(12),
  },

  checkIcon: {
    width: ms(20),
    height: ms(20),
    borderRadius: ms(10),
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: ms(10),
  },

  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: ms(24),
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: ms(16),
  },

  statBox: {
    alignItems: 'center',
  },

  statNumber: {
    color: '#7B1FA2',
  },

   videoFullscreen: {
    width: '100%',
    height: '100%',
    backgroundColor: '#000',
  },

  fullscreenBtn: {
    position: 'absolute',
    right: 10,
    // bottom: 30,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 8,
    borderRadius: 20,
    alignItems:'center'
  },
  fullscreenContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'black',
    zIndex: 9999, 
    elevation: 9999,
  },
  videoContainer: {
    width: '100%',
    height: ms(230),
    //borderRadius: ms(5),
    overflow: 'hidden',
    backgroundColor: 'black',
  },
  video: {
    width: '100%',
    height: '100%',
    // height: ms(230),
    //aspectRatio: 16 / 9,
    backgroundColor: '#000',
  },
  videoItem: {
    paddingVertical: ms(12),
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  activeVideo: {
    backgroundColor: '#F5F0FF',
  },
  bottomRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: ms(12),
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
   // marginLeft: ms(4),
    fontSize: ms(13),
    fontWeight: '600',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: ms(16),
    fontWeight: '700',
    color: Colors.black,
  },
  oldPrice: {
    fontSize: ms(13),
    color: Colors.gray,
    textDecorationLine: 'line-through',
    marginLeft: ms(8),
  },

  container: {
    padding: ms(12),
    borderRadius: ms(12),
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: ms(10),
    backgroundColor: Colors.white,
  },
  activeContainer: {
    borderColor: Colors.primary,
    backgroundColor: '#F5F0FF',
  },
  lockedContainer: {
    opacity: 0.6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnail: {
    width: ms(64),
    height: ms(48),
    borderRadius: ms(6),
    backgroundColor: '#E5E7EB',
  },
  info: {
    flex: 1,
    marginHorizontal: ms(10),
  },
  title: {
    fontSize: ms(13),
    fontWeight: '600',
    color: Colors.black,
  },
  activeTitle: {
    color: Colors.primary,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: ms(4),
  },
  duration: {
    fontSize: ms(11),
    color: Colors.gray,
    marginRight: ms(8),
  },
  badge: {
    fontSize: ms(11),
    fontWeight: '600',
  },
  free: {
    color: '#16A34A',
  },
  premium: {
    color: '#EA580C',
  },
   centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    //borderTopRightRadius:2,
    borderBottomRightRadius:2
    //borderRadius: 2,
  },
  titleWrapperFull: {
    position: 'absolute',
    top: 4,
    left: 35,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 2,
  },
  titleText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  bufferOverlay: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: 'rgba(0,0,0,0.4)',
  zIndex: 999,
},
bufferText: {
  marginTop: 8,
  color: '#fff',
  fontSize: 12,
  fontWeight: '500',
},
videoLoader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  loaderText: {
    color: '#fff',
    marginTop: 10,
    fontSize: 14,
  },
  listItem: {
    padding: 14,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  activeItem: {
    backgroundColor: '#f2f7ff',
  },
  resumeBadge: {
    marginTop: 4,
    fontSize: 12,
    color: Colors.primary,
  },

});