import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Wrapper from '../../../Wrapper'
import { LuckyLatters, PremiumText } from '../../../../common/input'
import { H2, Para } from '../../../../common/TestTag'
import { ms } from 'react-native-size-matters'
import { LuckyAndAvoid, Warning } from '../../../../common/UsingChaldeanSystemDisclaimer'

const ResultOfAlphabet = ({ route }) => {
    let data = route.params.data
    let luckyLatters = data?.luckyLetters
    let unLuckyLatters = data?.unluckyLetters

    return (
        <Wrapper>
            <PremiumText text="Based on the date of birth: 17 Sept 2025, here are the lucky and unlucky letters for your baby." />
            <View style={{ elevation: 4, backgroundColor: 'white', padding: ms(10), borderRadius: ms(5) }}>
                <H2 text="Lucky Letters" />
                <Para text="These letters are fortunate for your baby and can bring positive energy. Consider using these letters when choosing names, as they align well with your baby's numerological profile." />

                <View style={{ flexDirection: 'row', justifyContent: "flex-start", flexWrap: 'wrap' }}>
                    {luckyLatters?.map((ele) => <LuckyLatters l={ele} key={ele} b="#eeffeeff" c="#2c962cff" bc="#50fc50ff" />)}
                </View>

                <View
                    style={{
                        elevation: 4,
                        backgroundColor: 'white',
                        padding: ms(15),
                        marginTop: ms(20),
                        borderRadius: ms(5),
                        borderWidth: 0.5,
                        borderColor: "#50fc50ff",
                        backgroundColor: "#eeffeeff"
                    }}
                >
                    <LuckyAndAvoid
                        h="How to use Lucky Letters:"
                        i="✓"
                        c="green"
                        t={
                            [
                                "Start your baby's name with these letters for maximum benefit",
                                'Use these letters prominently in the name',
                                "These letters can enhance positive vibrations in your child's life"
                            ]
                        }
                    />
                </View>
            </View>

            <View style={{ elevation: 4, backgroundColor: 'white', padding: ms(10), borderRadius: ms(5), marginTop: ms(20) }}>
                <H2 text="Letters to Avoid" />
                <Para text="These letters may not be favorable for your baby and could create challenges. It's recommended to avoid or minimize the use of these letters in your baby's name." />

                <View style={{ flexDirection: 'row', justifyContent: "flex-start", flexWrap: 'wrap' }}>
                    {unLuckyLatters?.map((ele) => <LuckyLatters l={ele} key={ele} b="#ffececff" c="#be0000ff" bc="#ff8686ff" />)}
                </View>

                <View
                    style={{
                        elevation: 4,
                        backgroundColor: 'white',
                        padding: ms(15),
                        marginTop: ms(20),
                        borderRadius: ms(5),
                        borderWidth: 0.5,
                        borderColor: "#ff8686ff",
                        backgroundColor: "#ffececff"
                    }}
                >
                    <LuckyAndAvoid
                        h="Why avoid these letters:"
                        i="x"
                        c="red"
                        t={
                            [
                                "These letters may create energetic conflicts",
                                'Could lead to delays or challenges in life',
                                "May not align with your baby's natural vibrations"
                            ]
                        }
                    />
                </View>
            </View>

            <Warning text={`Lucky letters are based on numerological calculations derived from your baby's date of birth.\nWhile these guidelines can be helpful, remember that the love and intention behind choosing a name are equally important. Use this information as guidance while making a decision that feels right for your family.`} />
        </Wrapper>
    )
}

export default ResultOfAlphabet

const styles = StyleSheet.create({})