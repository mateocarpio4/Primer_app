import React, { useState } from 'react'
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export const ContadorScreen = () => {
    //hook useState: permite manejar el estado del contadot
    const [contador,setContador]= useState<number> (10);

    return (
        <View style={styles.container}>
        <Text style={styles.Text}> Contador: {contador}
            </Text>
            {/* <Button title='Enviar'
            onPress={() => setContador(contador + 1) }/> */}
            <TouchableOpacity onPress={() => setContador(contador + 1)} 
            style={[styles.buttonContador, styles.buttonLocationL]}>
                <Text style={styles.buttonText}>+1</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setContador(contador -1)} 
            style={[styles.buttonContador, styles.buttonLocationR]}
            disabled={contador == 0}>
            <Text style={styles.buttonTextMenos}>-1</Text>
            </TouchableOpacity>
        </View>
    )
}


//StyleSheet: Manejar correctamente los estilos en React Native
const styles = StyleSheet.create({
    container: {
        backgroundColor: "#696969",
        flex: 1,
        justifyContent: "center"
    },
    Text: {
        textAlign: "center",
        fontSize: 30,
        top: -80
    },
    buttonContador: {
        backgroundColor: "#800000",
        width: 60,
        height: 60,
        borderRadius: 50,
        justifyContent:"center",
        position: "absolute",
        bottom: 40,

    },
    buttonLocationL: {
        left: 30
    },
    buttonLocationR: {
        right: 30
    },
    buttonText: {
        textAlign: "center",
        color: "#000000",
        fontSize: 40,
        fontWeight: "bold"
    },
    buttonTextMenos: {
        textAlign: "center",
        color: "#000000",
        fontSize: 40,
        fontWeight: "bold"
    },
});
