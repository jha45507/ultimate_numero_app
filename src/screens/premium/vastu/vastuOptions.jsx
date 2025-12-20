// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// const VastuOptions = () => {
//     return (
//         <View>
//             <Text style={{justifyContent:'center',alignItems:"center"}}>VastuOptions</Text>
//         </View>
//     )
// }

// export default VastuOptions

// const styles = StyleSheet.create({})

import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import Wrapper from '../../Wrapper';
import { PremiumText } from '../../../common/input';
import { Colors } from '../../../common/color';
import { H2 } from '../../../common/TestTag';
import { moderateScale, ms } from 'react-native-size-matters';
import CategoryCard from './Common/categoryCard';
import VastuListCard from './Common/vastuListCard';
import { useSelector } from 'react-redux';
import { selectNumeroInsights } from '../../../store/numeroInsightsSlice';
import { useRoute, useNavigation } from '@react-navigation/native';

const VastuOptions = ({ navigation }) => {
  const route = useRoute();
  const [selectedOption, setSelectedOption] = useState('');
  const [selectedEntry, setSelectedEntry] = useState(null);

  //    const { entries = [], category = 'Vastu Category' } = location.state || {};
  //const { entries = [], category = 'Vastu Category' } = route.data || {};
  const { entries = [], category = 'Vastu Category', locationType } =
    route.params || {};
  const tag = entries[0]?.tag || '';

  // Get unique options from entries
  const uniqueOptions = [...new Set(entries.map(entry => entry.option))].filter(
    Boolean,
  );

  console.log('Entries:', entries);

  const handleOptionChange = e => {
    const option = e.target.value;
    setSelectedOption(option);

    if (option) {
      // Find the entry for this option
      const optionEntry = entries.find(entry => entry.option === option);
      setSelectedEntry(optionEntry || null);
    } else {
      setSelectedEntry(null);
    }
  };

  const goBack = () => {
    navigate('/vastu');
  };

  const renderArrayAsPoints = items => {
    if (!items) return null;
    if (Array.isArray(items)) {
      return (
        <ul className="list-none list-inside space-y-2">
          {items.map((item, index) => (
            <li key={index} className="para-sm text-gray-600">
              -{item}
            </li>
          ))}
        </ul>
      );
    } else {
      return <p className="para-sm text-gray-600">{items}</p>;
    }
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
      <PremiumText text={camelCaseToTitle(category)} />

      <H2 text={camelCaseToTitle(category)} style={{ color: Colors.black }} />

      <H2
        text={` Select an option to get specific Vastu guidance for your ${category.toLowerCase()}.`}
        style={{ color: Colors.text }}
      />

      {/* Step 1: Select space */}
      <>
        {/* {/* <H2 text="Step 1 · Choose a space" style={{ color: Colors.text }} /> */}
        {/* <View style={styles.container}>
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
                selectedBorderWidth={isSelected ? '2' : '1.5'}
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
        </View>  */}
      </>
      {/* Step 2: Show categories */}
      <>
        {/* <H2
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
                leftText={
                  categoryData?.category?.charAt(0)?.toUpperCase() || 'V'
                }
                onPress={() => handleCategoryClick(categoryData)}
              />
            ))}
          </View>
        )} */}
      </>
    </Wrapper>
  );
};

export default VastuOptions;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingTop: ms(20),
    justifyContent: 'space-between',
  },
});
