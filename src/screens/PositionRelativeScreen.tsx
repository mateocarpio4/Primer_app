import React from 'react'
import { StyleSheet, View } from 'react-native'

export const PositionRelativeScreen = () => {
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
        width:300,
        height: 300,
        backgroundColor: "#025159",
        justifyContent: "center",
        alignItems: "center"
    },
    boxBlue: {
        width: 100,
        height: 100,
        backgroundColor: "#3F858C",
        borderWidth: 10,
        borderColor:"white",
        //position: "relative"
        //Posiciones: top, bottom, left, rigth
        //top: 130,
        //left: 50
    },
    boxBle:{
        width: 100,
        height: 100,
        backgroundColor: "#7AB8BF",
        borderWidth: 10,
        borderColor:"white",
        //top: -50
    }
})
