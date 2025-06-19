import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'

const Wrapper = ({ children }) => {
  const navigate = useNavigation()
  useEffect(() => {
    navigate.navigate('/HomeScreen')
  }, [])

  return (
    <>
      {children}
    </>
  )
}

export default Wrapper

const styles = StyleSheet.create({})