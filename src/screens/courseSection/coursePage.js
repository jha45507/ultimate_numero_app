import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import Wrapper from '../Wrapper';
import { H2, Para } from '../../common/TestTag';
import { Colors } from '../../common/color';
import CourseSlider from '../../common/courseSlider';
import { ms } from 'react-native-size-matters';
import CourseCard from './common/courseCard';
import { userToken } from '../../utils/userToken';
import { formatDate } from '../../utils/dateCalculationFunction';
import axios from 'axios';
import { API,VITE_PUBLIC_ASSET,VITE_AWS_S3_FOLDER_PATH } from '@env';
import { selectUser } from '../../store/userSlice';
import { useSelector } from 'react-redux';

const awsURL = VITE_PUBLIC_ASSET + VITE_AWS_S3_FOLDER_PATH;

const CoursePage = ({navigation}) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const user = useSelector(selectUser);

   const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    if (hours > 0) {
      return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
    return `${mins}m`;
  };

  const sliderData = [
    {
      id: '1',
      title: 'Transform Your Life with Number Wisdom',
      subtitle: 'Discover your true potential through numerology',
    },
    {
      id: '2',
      title: 'Unlock Your Destiny',
      subtitle: 'Numbers reveal your hidden strengths',
    },
    {
      id: '3',
      title: 'Ancient Wisdom, Modern Living',
      subtitle: 'Apply numerology in everyday life',
    },
  ];

  const fetchCourses = useCallback(async () => {
    try {
      setLoading(true);

      const headers = await userToken();
      const response = await axios.get(`${API}courses`, { headers });
      if (response?.data?.success && Array.isArray(response?.data?.data)) {
       setCourses(response.data.data);
      } else {
        setCourses([]);
      }
    //   const courseData = Array.isArray(response?.data) ? response.data : response?.data?.data || [];
    //   setCourses(courseData);
    } catch (error) {
      console.error('Error fetching courses:', error);
      setCourses([]); // prevent crash
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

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

  const handleCoursePress = (course) => {
  console.log('Clicked Course 👉', course);
  console.log('Clicked Course Slug 👉', course?.slug);

  navigation.navigate('CourseDetails', {
    slug: course?.slug,
    data: course,
    });
  };

  const isIndian = String(user?.countryCode) === '91';
  const currency = isIndian ? 'INR' : 'USD';
  const currencySymbol = isIndian ? '₹' : '$';


  return (
    <Wrapper >
      <CourseSlider data={sliderData} />

      <H2
        text="Our Courses"
        style={{
          textAlign: 'center',
          color: Colors.black,
          marginTop: ms(20),
        }}
      />

      <Para
        style={{ textAlign: 'center', fontWeight: '500' }}
        text="Master the ancient art of numerology with our comprehensive course library. From beginner fundamentals to advanced techniques."
      />

      {loading ? (
        <ActivityIndicator
          size="large"
          color={Colors.primary}
          style={{ marginTop: ms(30) }}
        />
      ) : (
        <View style={{ paddingHorizontal: ms(8) }}>
          {courses.length === 0 ? (
            <Para
              text="No courses available"
              style={{ textAlign: 'center', marginTop: ms(20) }}
            />
          ) : (
            courses.map((course, index) => (
              <CourseCard
                //key={course?.slug || index}
                key={course?._id || index}
                //image={require('../../images/logo.png')}
                image={course?.thumbnailS3Key ? { uri: `${awsURL}/courses/loshugrid/${course.thumbnailS3Key}` } : require('../../images/logo.png')}
                duration={formatDuration(course.courseDuration)}
                title={course?.title || 'Untitled Course'}
                subtitle={course?.description || ''}
                author={course?.author || 'Admin'}
                updatedAt={course?.updatedAt ? `Updated ${formatDate(course.updatedAt)}` : ''}
                access={course?.validity ? `${course.validity} days access` : 'Lifetime access'}
                rating={course?.rating || 0}
                price={course.isEnrolled ? "Enrolled" : (`${currencySymbol}${course.price?.[currency]}` || 'FREE')}
                oldPrice={course.isEnrolled ? "" : (course?.originalPrice ? `${currencySymbol}${course.originalPrice?.[currency]}` : null)}
                onPress={() => handleCoursePress(course)}
                //isEnrolled={course.isEnrolled}
                // onPress={() => navigation.navigate(`CourseDetails/${course?.slug}`,{data: course,})}
              />
            ))
          )}
        </View>
      )}
    </Wrapper>
  );
};

export default CoursePage;

const styles = StyleSheet.create({
    centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
