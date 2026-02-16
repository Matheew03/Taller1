import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

interface Props {
navigation: {
    navigate: (screen: string) => void;
};
}

export const LoginScreen = ({ navigation }: Props) => {
return (
    <View style={styles.container}>
    <Text style={styles.title}>Pantalla de Login</Text>

    <Button
        title="Ir a Registro"
        onPress={() => navigation.navigate('Register')}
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
