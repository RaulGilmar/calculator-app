import { Colors } from '@/constants/Colors';
import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import * as Haptics from 'expo-haptics';

interface Props {
  label: string;
  press?: () => void;
  longPress?: () => void;
  position?: 'left' | 'right';
}

export default function Button({ label, press, longPress, position = 'right' }: Props) {
  const isOperator = ['/', '*', '-', '+'].includes(label);
  const isBackspaceOrPoint = ['⌫', '.'].includes(label);


  const handlePress = () => {
    if (label === 'C' || label === '=') {
      Haptics.selectionAsync(); //
    }
    press && press();
  };

  return (
    <Pressable
      onPress={handlePress}
      onLongPress={longPress}
      style={({ pressed }) => [
        styles.botonFlotante,
        isBackspaceOrPoint ? { backgroundColor: Colors.transparent , elevation: 0, shadowColor: Colors.transparent }
        : { backgroundColor: isOperator ? Colors.operatorButton : Colors.button },
        pressed && { opacity: 0.6 },        pressed && { opacity: 0.6 },
        position === 'left' && { marginRight: 'auto' },
        position === 'right' && { marginLeft: 'auto' },

      ]}>
      <Text style={styles.botonTexto}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botonFlotante: {
    padding: 20,
    margin: 5,
    borderRadius: 10,
    elevation: 5,
    shadowColor: Colors.text,
    minWidth: 60,
    alignItems: 'center',
  },
  botonTexto: {
    color: Colors.buttonText,
    fontSize: 20,
    fontFamily: 'SpaceMono',
  },
});

