import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export const FlexScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.box1}>Caja 1</Text>
            <Text style={styles.box2}>Caja 2</Text>
            <Text style={styles.box3}>Caja 3</Text>
            <Text style={styles.box1}>Caja 4</Text>
            <Text style={styles.box2}>Caja 5</Text>
            <Text style={styles.box3}>Caja 6</Text>        
            <Text style={styles.box1}>Caja 7</Text>
            <Text style={styles.box2}>Caja 8</Text>
            <Text style={styles.box3}>Caja 9</Text>
            <Text style={styles.box1}>Caja 0</Text>
            <Text style={styles.box2}>Caja 01</Text>
            <Text style={styles.box3}>Caja 02</Text>
            <Text style={styles.box1}>Caja 03</Text>
            <Text style={styles.box2}>Caja 04</Text>
            <Text style={styles.box3}>Caja 05</Text>
            <Text style={styles.box1}>Caja 06</Text>
            <Text style={styles.box2}>Caja 07</Text>
            <Text style={styles.box3}>Caja 08</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        //height: 400,
        backgroundColor: "#02735E",
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        flexWrap: 'wrap'
    },
    box1:{
        //flex: 1,
        borderWidth: 1,
        borderColor: "white",
        fontSize: 30,
        //alignSelf: 'center'
    },
    box2:{
        //flex: 2,
        borderWidth: 3,
        borderColor: "white",
        fontSize: 30,
        //alignSelf: 'flex-start'
    },
    box3:{
        //flex: 1,
        borderWidth: 3,
        borderColor: "white",
        fontSize: 30,
        //alignSelf: 'flex-end'
    }
})
