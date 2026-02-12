import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { ms } from 'react-native-size-matters'
import { Para } from '../../../common/TestTag'
import CountriesName from '../../appointmentSection/common/countryName'
import { Colors } from '../../../common/color'

const CountryModal = ({ selectedCountry, setSelectedCountry, result1, modalVisible2, setModalVisible2 }) => {
    return (
        <Modal
            animationType="slide"
            transparent
            visible={modalVisible2}
            onRequestClose={() => setModalVisible2(!modalVisible2)}
        >
            <View style={styles.centeredView}>
                <View style={styles.modalView}>
                    <View style={styles.header}>
                        <Para text="Select Country" />
                        <TouchableOpacity onPress={() => setModalVisible2(!modalVisible2)} activeOpacity={0.8}>
                            <Text style={styles.closeButton}>x</Text>
                        </TouchableOpacity>
                    </View>

                    <CountriesName
                        selectedCountry={selectedCountry}
                        setSelectedCountry={setSelectedCountry}
                        button={true}
                        onPress={result1}
                    />
                </View>
            </View>
        </Modal>
    )
}

export default CountryModal

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalView: {
        paddingHorizontal: ms(10),
        paddingVertical: ms(25),
        backgroundColor: Colors.white,
        borderTopLeftRadius: ms(20),
        borderTopRightRadius: ms(20),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: ms(10),
    },
    closeButton: {
        fontSize: ms(18),
        borderColor: Colors.gray,
        //borderWidth: 1,
        paddingHorizontal: ms(10),
        paddingTop: ms(1),
        paddingBottom: ms(4),
        backgroundColor: Colors.primary,
        color: Colors.white,
        borderRadius: ms(20),
        overflow: 'hidden',
        textAlign: 'center',
    },
});