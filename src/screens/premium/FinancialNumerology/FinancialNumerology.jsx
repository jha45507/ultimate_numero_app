import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Wrapper from '../../Wrapper';
import { PremiumText, Square } from '../../../common/input';
import { bankNumber, career, finance, invest, user } from '../../../common/images';

const FinancialNumerology = ({ navigation }) => {
  return (
    <Wrapper>
      <PremiumText text={`Financial numerology helps you understand the energy of numbers related to money, investments, and wealth creation. By analyzing your personal numbers in relation to financial decisions, you can make better choices about investments, banking, and wealth-building strategies.${'\n\n'}Discover the best timing for investments, check your bank account number compatibility, and learn remedies to attract wealth and prosperity into your life.`}/>
      <View
        style={{
          flexWrap: 'wrap',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Square
          onPress={() => navigation.navigate('InvestmentInput')}
          source={invest}
          text="Investment"
        />
        <Square
          onPress={() => navigation.navigate('BankAccountInput')}
          source={bankNumber}
          text="Bank Account Number"
        />
        <Square
          onPress={() => navigation.navigate('RemedyForWealthResult')}
          source={career}
          text="Remedy for wealth"
        />
        {/* </View> */}
      </View>
    </Wrapper>
  );
};

export default FinancialNumerology;
