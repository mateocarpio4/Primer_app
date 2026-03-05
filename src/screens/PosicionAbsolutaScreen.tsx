import React from 'react'
import { StyleSheet, View } from 'react-native'

export const PosicionAbsolutaScreen = () => {
    return (
        <View style = {styles.container}>
            <View style = {styles.boxBlue}></View>
            <View style = {styles.boxBle}></View>
        </View>
    )
}
const styles = StyleSheet.create({
    container:{
        //flex: 1,
        width: 300,
        height: 300,
        backgroundColor: "#025159",
        //justifyContent: "center",
        //alignItems: "center"
    },
    boxBlue: {
        width: 100,
        height: 100,
        backgroundColor: "#3F858C",
        borderWidth: 10,
        borderColor:"white",
        position: "absolute",
        //top: 0
        //bottom: 10
        right: 0
    },
    boxBle:{
        width: 100,
        height: 100,
        backgroundColor: "#7AB8BF",
        borderWidth: 10,
        borderColor:"white",
        position: "absolute",
        right: 0,
        bottom: 0
    }
})
