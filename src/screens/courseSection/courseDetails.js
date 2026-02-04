import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet, ActivityIndicator, Alert,Pressable ,Text,FlatList, Image,ScrollView} from 'react-native';
import Wrapper from '../Wrapper';
import { H2, Para } from '../../common/TestTag';
import { Colors } from '../../common/color';
import { moderateScale, ms } from 'react-native-size-matters';
import CourseInfoCard from './common/courseInfoCard';
import { selectUser } from '../../store/userSlice';
import { useSelector } from 'react-redux';
import { userToken } from '../../utils/userToken';
import axios from 'axios';
import { API,VITE_PUBLIC_ASSET } from '@env';
import { createOrderAndMakePayment } from '../../functions/Payment';
import Icon from '../../common/icons';
import CommonCard from '../../common/commonCard';
import Video from 'react-native-video';
import { Button } from '../../common/input';
import SubscriptionModal from './common/courseModal';
import CourseSubscriptionModal from './common/courseModal';


const CourseDetails = ({route,navigation}) => {
   // const course  = route.course || null;
    const slug = route?.params?.slug;
    const course = route?.params?.data;
    console.log('Received Slug 👉', slug);
    console.log('Received Course Data 👉', course);

    const [courseData, setCourseData] = useState(course);
    const [enrollmentDetails, setEnrollmentDetails] = useState(null);
    const [videos, setVideos] = useState([]);
    const [currentVideo, setCurrentVideo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [paymentLoading, setPaymentLoading] = useState(false);
    const [showSubscriptionAlert, setShowSubscriptionAlert] = useState(false);
    const user = useSelector(selectUser);
    const [collapsed, setCollapsed] = useState(false);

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
            navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'CoursePage' } }); // Redirect to course list if course not found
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
  };

  //   if (!slug) {
  //   return (
  //     <Wrapper>
  //       <Para text="Invalid course" />
  //     </Wrapper>
  //   );
  // }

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
        amount: course.price.INR,
        notes: ["course"]
      }

      const userData = {
        userInputs: {},
        courseId: course._id,
      }

      const callbackUrl = `${API}enrollments/verify-payment`;

      // Call payment API
      await createOrderAndMakePayment(paymentData, userData, user, callbackUrl, "videoPay",navigation);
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
          <Button containerStyle={{width:200}} text={"Back to Courses"} onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'CoursePage' } })}/>
        </View>
      </Wrapper>
    );
  }


  return (
    <Wrapper>

      {/* ================= VIDEO PLAYER ================= */}
      {/* <CommonCard> */}
         {/* <View style={styles.videoContainer}>
        <Video
          source={{ uri: 'https://www.w3schools.com/html/mov_bbb.mp4' }}
          style={{ width: '100%', aspectRatio: 16 / 9 }}
          controls
        />
        </View> */}
        {currentVideo ? (
          <View style={styles.videoContainer}>
            <Video
              source={{
               uri: currentVideo ? `${VITE_PUBLIC_ASSET}${currentVideo.s3BasePath}/stream/master.m3u8` : null}}
              //uri: currentVideo?.videoUrl?.startsWith('http') ? currentVideo.videoUrl : `${VITE_PUBLIC_ASSET}${currentVideo.videoUrl}`,}}
              style={styles.video}
              controls
              resizeMode="cover"
              paused={true}
              onLoad={() => console.log('Video Loaded')}
              onError={(e) => console.log('Video Error 👉', e)}
              //muted={false}
              onPictureInPictureStatusChanged={false}
              poster={currentVideo ? `${VITE_PUBLIC_ASSET}${currentVideo.s3BasePath}/thumbnail.jpg` : null}
            />

            <Para
              style={{ marginTop: ms(8), fontWeight: '600' }}
              text={currentVideo?.title || 'Video'}
            />
          </View>
        ) : (
          <Para text="Select a video to play" />
        )}
      {/* </CommonCard> */}

      {/* Course Info */}
      <CommonCard>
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

                {/* <View style={[styles.statsRow,{borderTopWidth: 0,paddingTop: ms(0),}]}>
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
                </View> */}
              </>
            )}
      </CommonCard>
      
      
      {/* Video List Sidebar */}
      <CommonCard text={"Course Content"} textColor={{color:Colors.black}}>

        {/* <FlatList
          data={videos.sort((a, b) => a.order - b.order)}
          keyExtractor={(item) => item._id || item.order.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <VideoListItem
              video={item}
              isActive={currentVideo?.order === item.order}
              onPress={handleVideoClick}
              isLocked={
                !item.isFree &&
                !enrollmentDetails &&
                !courseData.isEnrolled
              }
            />
          )}
        /> */}
         <ScrollView
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled={true}
            style={{ maxHeight: ms(300) }} // 👈 approx height for 3 cards
          >

        <View style={{marginTop:ms(20)}}>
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
              />
            ))}
        </View>
        </ScrollView>

         {!enrollmentDetails && !courseData.isEnrolled && (
          <>
            {/* Price */}
            <View style={styles.bottomRow}>
              <Text style={styles.ratingText}>Price:</Text>
              <View style={styles.priceRow}>
                <Text style={styles.price}>₹{course.price.INR || "FREE"}</Text>
                  {course.originalPrice && (
                    <Text style={styles.oldPrice}>₹{course.originalPrice.INR}</Text>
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
            <Para text={`🔒 Secure payment`} style={{textAlign:"center"}}/>
          </>
          )} 

      </CommonCard>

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


      {/* <CourseInfoCard course={course} /> */}
    </Wrapper>
  );
};

const VideoListItem = ({ video, isActive, onPress, isLocked }) => {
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
            uri: `${VITE_PUBLIC_ASSET}${video.s3BasePath}/thumbnail.jpg`,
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

  videoContainer: {
  width: '100%',
  height: ms(220),
  borderRadius: ms(5),
  overflow: 'hidden',
},

video: {
  width: '100%',
  // height: '100%',
  aspectRatio: 16 / 9,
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
});