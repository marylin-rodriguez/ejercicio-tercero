import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const TarjetaInfo = () => {
  return (
    <View style={styles.tarjeta}>
      
      {/* Título */}
      <Text style={styles.titulo}>
        Tarjeta de Información
      </Text>

      {/* Línea horizontal */}
      <View style={styles.linea} />

      {/* Descripción */}
      <Text style={styles.descripcion}>
        Este es un ejemplo de una tarjeta creada con React Native.
        Aquí estamos practicando el uso de View y estilos básicos.
      </Text>

    </View>
  );
};

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#fff',
    padding: 15,
    margin: 15,
    borderRadius: 10,
    elevation: 3, // sombra en Android
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  linea: {
    height: 1,
    backgroundColor: 'gray',
    marginVertical: 10,
  },
  descripcion: {
    fontSize: 14,
    color: '#333',
  },
});


export default TarjetaInfo;