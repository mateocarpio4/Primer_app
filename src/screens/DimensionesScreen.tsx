import React from 'react'
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native'

export const DimensionesScreen = () => {
    //hook useWindowDimensions: Permite capturar la demimension del dispositivo
    const {width, height} = useWindowDimensions();
  return (
    <View>
        <View style={styles.container}>
            <View style = {{...styles.boxAzul, width: width *0.20}}></View>
            <View style={styles.boxGris}></View>
        </View>
        <Text style= {styles.text}>W: {width} - H: {height} </Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: 600,
        backgroundColor: "#45214A"
    },
    boxAzul:{
        backgroundColor: "#323050",
        //width: "50%",
        height: "50%"
    },
    boxGris:{
        backgroundColor: "#21445B"
    },
    text: {
        fontSize: 30,
        fontWeight: "bold"
    }
})
