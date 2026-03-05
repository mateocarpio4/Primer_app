import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export const BoxObjectModelScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Box Object Model</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: "#7FFFD4"
    },
    title: {
        fontSize: 20,
        //width: 150,
        borderWidth: 10,
        //padding: 10
        paddingHorizontal:100,
        paddingVertical: 30,
        //marginRight:20,
        //marginLeft: 20,
        marginHorizontal: 20
    }
})
