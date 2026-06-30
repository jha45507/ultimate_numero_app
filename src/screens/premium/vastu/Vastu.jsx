import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import Wrapper from '../../Wrapper';
import { Button, PremiumText } from '../../../common/input';
import { Colors } from '../../../common/color';
import { H2, Para } from '../../../common/TestTag';
import { moderateScale, ms,scale } from 'react-native-size-matters';
import CategoryCard from './Common/categoryCard';
import VastuListCard from './Common/vastuListCard';
import { useSelector } from 'react-redux';
import { selectNumeroInsights } from '../../../store/numeroInsightsSlice';
import { VITE_PUBLIC_ASSET, VITE_AWS_S3_FOLDER_PATH } from '@env';
import CommonBox from '../../../common/commonBox';

const Vastu = ({ navigation }) => {
  const [selectedSpace, setSelectedSpace] = useState('home');
  const insights = useSelector(selectNumeroInsights);

  const homeCategories = Array.isArray(insights?.vastu?.house)
    ? insights.vastu.house
    : [];
  const officeCategories = Array.isArray(insights?.vastu?.office)
    ? insights.vastu.office
    : [];

  const categoriesBySpace = {
    home: homeCategories,
    office: officeCategories,
  };

  const selectedCategories = selectedSpace
    ? categoriesBySpace[selectedSpace] ?? []
    : [];

  const handleCategoryClick = categoryData => {
    if (!categoryData) {
      return;
    }
    navigation.navigate('VastuOptions', {
    entries: categoryData.entries,
    category: categoryData.category,
    locationType: selectedSpace,
  });
  };

  function camelCaseToTitle(str) {
    if (!str) return '';
    return str
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, match => match.toUpperCase())
      .trim();
  }
  return (
    <Wrapper>
      <PremiumText text="Discover the combined wisdom of Vastu Shastra and numerology. Start by choosing the space you would like to harmonise, then explore tailored guidance for each category." />

      {/* Step 1: Select space */}
      <>
        <H2 text="Step 1 · Choose a space" style={{ color: Colors.text }} />
        <View style={styles.container}>
          {['home', 'office'].map(space => {
            const isSelected = selectedSpace === space;
            const hasCategories = (categoriesBySpace[space] ?? []).length > 0;
            return (
              <CategoryCard
                key={space}
                title={camelCaseToTitle(space)}
                selectedBorderColor={
                  isSelected ? Colors.borderBlue300 : '#E5E7EB'
                }
                selectedBorderWidth={isSelected ? 2 : 1.5}
                subtitle={
                  hasCategories
                    ? `View ${categoriesBySpace[space].length} Vastu categories`
                    : 'No insights available'
                }
                selectedSpace={selectedSpace === space}
                onPress={() => hasCategories && setSelectedSpace(space)}
              />
            );
          })}
        </View>
      </>
      {/* Step 2: Show categories */}
      <>
        <H2
          text="Step 2 · Explore categories"
          style={{ color: Colors.text, paddingTop: ms(20) }}
        />
        {selectedSpace && selectedCategories.length === 0 && (
          <H2
            text="Insights for the selected space are not available at the moment. Please choose a different option."
            style={{ color: Colors.text, paddingTop: ms(20) }}
          />
        )}

        {selectedCategories.length > 0 && (
          <View style={{ paddingTop: ms(15) }}>
            {selectedCategories.map((categoryData, index) => (
              <VastuListCard
                key={`${selectedSpace}-${categoryData?.category ?? index}`}
                title={
                  camelCaseToTitle(categoryData?.category) || 'Vastu Category'
                }
                subtitle="Tap to explore details"
                leftImage={{uri: `${VITE_PUBLIC_ASSET}${VITE_AWS_S3_FOLDER_PATH}/icons/${categoryData?.entries[0]?.iconUrl}` }}
                // leftText={
                //   categoryData?.category?.charAt(0)?.toUpperCase() || 'V'
                // }
                onPress={() => handleCategoryClick(categoryData)}
              />
            ))}
          </View>
        )}
      </>
      <CommonBox backgroundColor='#faf5ff' borderColor="#c084fc">
        <Para style={{textAlign:"center",fontSize: scale(13),marginVertical: moderateScale(0),}} text={`Need a comprehensive vastu numerology report?`}/>
        <Para style={{textAlign:"center",marginVertical: moderateScale(10),}}  text={`Get an expert report on how your home or office numbers affect your energy, prosperity, and well-being.`}/>
        <Button containerStyle={{marginTop: ms(10),}} text="Get Vastu Report" onPress={() => navigation.navigate('Drawer', { screen: 'Tabs', params: { screen: 'NumerologyReports' } })}/>
      </CommonBox>
    </Wrapper>
  );
};

export default Vastu;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingTop: ms(20),
    justifyContent: 'space-between',
  },
});
