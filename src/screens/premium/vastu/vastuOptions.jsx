import { StyleSheet, Text, View } from 'react-native';
import React, { useState, useEffect, useMemo } from 'react';
import Wrapper from '../../Wrapper';
import { PremiumText } from '../../../common/input';
import { Colors } from '../../../common/color';
import { H2 } from '../../../common/TestTag';
import { moderateScale, ms } from 'react-native-size-matters';
import { useRoute, useNavigation } from '@react-navigation/native';
import DropDownPicker from 'react-native-dropdown-picker';
import { fs } from '../../../common/fontSize';
import CommonBox from '../../../common/commonBox';
import Icon from '../../../common/icons';

const VastuOptions = ({ navigation }) => {
  const route = useRoute();
  const [selectedOption, setSelectedOption] = useState('');
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);

  //    const { entries = [], category = 'Vastu Category' } = location.state || {};
  //const { entries = [], category = 'Vastu Category' } = route.data || {};
  const {
    entries = [],
    category = 'Vastu Category',
    locationType,
  } = route.params || {};
  const tag = entries[0]?.tag || '';

  // Get unique options from entries
  // const uniqueOptions = [...new Set(entries.map(entry => entry.option))].filter(
  //   Boolean,
  // );

  const uniqueOptions = useMemo(() => {
    return [...new Set(entries.map(entry => entry.option))].filter(Boolean);
  }, [entries]);

  useEffect(() => {
    setItems(uniqueOptions.map(o => ({ label: o, value: o })));
  }, [uniqueOptions]);

  // when selectedOption changes, update selectedEntry
  useEffect(() => {
    if (selectedOption) {
      const optionEntry = entries.find(
        entry => entry.option === selectedOption,
      );
      setSelectedEntry(optionEntry || null);
    } else {
      setSelectedEntry(null);
    }
  }, [selectedOption, entries]);

  console.log('Entries:', entries);

  const renderArrayAsPoints = items => {
    if (!items) return null;
    if (Array.isArray(items)) {
      return items.map((item, index) => (
        <View
          style={{
            flexDirection: 'row',
            //alignItems: 'center',
            width: '90%',
            paddingTop: ms(10),
          }}
          key={index}
        >
          <Icon
            color={Colors.heading}
            name="dot-single"
            size={ms(30)}
            type="Entypo"
          />
          <Text
            style={{
              fontSize: fs.sm,
              fontWeight: 400,
              color: Colors.text,
            }}
          >
            {item}
          </Text>
        </View>
      ));
    } else {
      return <H2 key={index} text={items} style={{ color: Colors.text }} />;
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

      <H2
        text={`Select an option to get specific Vastu guidance for your ${camelCaseToTitle(
          category,
        )}.`}
        style={{ color: Colors.text, paddingTop: ms(10), fontWeight: '500' }}
      />

      {/* Dropdown for Option Selection */}
      <>
        <H2
          text={`Select ${camelCaseToTitle(tag)}`}
          style={{ color: Colors.text, paddingTop: ms(20) }}
        />

        <View style={[styles.dropdownWrapper, { zIndex: 1000 }]}>
          <DropDownPicker
            open={open}
            value={selectedOption}
            items={items}
            setOpen={setOpen}
            setValue={setSelectedOption}
            setItems={setItems}
            placeholder={`Choose a ${camelCaseToTitle(tag)}`}
            style={styles.dropdown}
            dropDownContainerStyle={styles.dropDownContainer}
            textStyle={styles.text}
            listMode="SCROLLVIEW"
          />
        </View>
      </>

      {uniqueOptions.length === 0 && (
        <H2
          text={'No options available for this category.'}
          style={{
            color: Colors.text,
            textAlign: 'center',
            paddingTop: ms(10),
            fontWeight: '500',
          }}
        />
      )}

      {/* Details Section */}

      {selectedEntry ? (
        <View style={{ marginTop: ms(10) }}>
          <H2 text={selectedEntry.title} style={{ paddingTop: ms(10) }} />
          <H2
            text={`Direction: ${selectedEntry.option}`}
            style={{ color: Colors.text, paddingTop: ms(10), fontSize: fs.sm }}
          />

          <H2
            text={selectedEntry.remark}
            style={{
              color: Colors.text,
              marginTop: ms(5),
              fontWeight: '500',
              fontSize: fs.sm,
            }}
          />

          {selectedEntry.description ? (
            <H2
              text={selectedEntry.description}
              style={{
                color: Colors.text,
                marginTop: ms(10),
                fontWeight: '500',
                fontSize: fs.sm,
                textAlign: 'justify',
              }}
            />
          ) : null}

          <CommonBox heading={'Issues'}>
            {renderArrayAsPoints(selectedEntry.issues)}
          </CommonBox>

          <CommonBox heading={'Remedies'}>
            {renderArrayAsPoints(selectedEntry.remedies)}
          </CommonBox>

          {/* {renderArrayAsPoints(selectedEntry.points)} */}
        </View>
      ) : null}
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
  dropdownWrapper: {
    width: '100%',
    marginTop: ms(12),
  },
  dropdown: {
    borderColor: '#D1D5DB', // gray-300
    borderRadius: 8,
    paddingHorizontal: 8,
    backgroundColor: '#fff',
    height: moderateScale(44),
  },
  dropDownContainer: {
    borderColor: '#D1D5DB',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 14,
    color: Colors.text,
  },
});
