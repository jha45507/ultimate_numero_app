import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Wrapper from '../../../Wrapper';
import { H2, Para } from '../../../../common/TestTag';
import { ms } from 'react-native-size-matters';
import { Button, Circle } from '../../../../common/input';
import { Colors } from '../../../../common/color';
import { fs } from '../../../../common/fontSize';
import { Warning } from '../../../../common/UsingChaldeanSystemDisclaimer';
import GradientInfoBox from '../../../../common/gradientInfoBox';
import CommonBox from '../../../../common/commonBox';
import StatusBox from '../../../../common/statusBox';
import GradientButton from '../../../../common/gradientBtn';

const Result = ({ route,navigation }) => {
    const {
        husband = {},
        wife = {},
        isCompatible = false,
        isProposedNameCompatible = false,
        proposedMarriedName = {}
    } = route.params.data || {};

    return (
        <Wrapper>
            <GradientInfoBox
              highlightText={husband.name}
              text={`Name compatibility analysis for`}
              text2={"and"}
              highlightText2={wife.name}
            />           
            <Para text={"Based on numerological harmony between both partners for choosing the ideal married name"} style={{textAlign:'center'}}/>

            {/* Current Name Compatibility Analysis */}
            <CommonBox heading={"Current Name Compatibility Analysis"} backgroundColor={isCompatible ? Colors.bgGreen50 : Colors.bgRed50} borderColor={isCompatible ? Colors.borderGreen200 : Colors.borderRed200}>
                  <H2 text={`Current Wife's Name: ${wife.name}`} style={{color:Colors.labelColor,textAlign:'center'}}/>

                   <Circle num={wife.nameNumber} title="Current Name Number" />
                   <StatusBox
                        text={isCompatible ? 'Current Name is Compatible' : 'Current Name is Not Compatible'}
                        textColor={isCompatible ? Colors.textGreen700 : Colors.textRed700}
                        containerBorderColor={
                        isCompatible ? Colors.borderGreen300 : Colors.borderRed300
                        }
                        containerColor={isCompatible ? Colors.bgGreen100 : Colors.bgRed100}
                        showIcon={false}
                        containerStyle={{marginHorizontal: ms(0),padding: ms(10),}}
                    />
            </CommonBox>

            {/* Proposed Married Name Analysis */}
            {proposedMarriedName.name && (
             <CommonBox heading={"Proposed Married Name Analysis"} backgroundColor={isProposedNameCompatible ? Colors.bgGreen50 : Colors.bgRed50} borderColor={isProposedNameCompatible ? Colors.borderGreen200 : Colors.borderRed200}>
                  <H2 text={`Proposed Married Name: ${proposedMarriedName.name}`} style={{color:Colors.labelColor,textAlign:'center'}}/>

                   <Circle num={proposedMarriedName.nameNumber} title="Proposed Name Number" />
                   <StatusBox
                        text={isProposedNameCompatible ? 'Proposed Name is Compatible' : 'Proposed Name is Not Compatible'}
                        textColor={isProposedNameCompatible ? Colors.textGreen700 : Colors.textRed700}
                        containerBorderColor={
                        isProposedNameCompatible ? Colors.borderGreen300 : Colors.borderRed300
                        }
                        containerColor={isProposedNameCompatible ? Colors.bgGreen100 : Colors.bgRed100}
                        showIcon={false}
                        containerStyle={{marginHorizontal: ms(0),padding: ms(10),}}

                    />
             </CommonBox>
            )}

            <CommonBox backgroundColor={Colors.bgBlue50} borderColor={Colors.borderBlue300}>
                <Para style={{textAlign:'center',fontSize:ms(14)}} text="Want to correct or improve your name for better compatibility? Use our Name Correction tool!" />
                <Button text="Go to Name Correction" onPress={() => navigation.navigate('NameCorrectionInput')} />
            </CommonBox>
            
            {/* Note Section */}
            <Warning  text={` This analysis is based on numerological principles for name compatibility in marriage.\n\nWhile numerology can provide valuable guidance for choosing an auspicious name, the most important factors in a successful marriage are love, understanding, respect, and commitment between partners.`} />

        </Wrapper>
    );
}

export default Result