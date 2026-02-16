import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

interface Props {
navigation: {
    navigate: (screen: string) => void;
};
}

export const RegistroScreen = ({ navigation }: Props) => {
return (
    <View style={styles.container}>
    <Text style={styles.title}>Pantalla de Registro</Text>

    <Button
        title="Volver a Login"
        onPress={() => navigation.navigate('Login')}
    />
    </View>
);
};

const styles = StyleSheet.create({
container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
},
title: {
    fontSize: 20,
    marginBottom: 20
}
});
