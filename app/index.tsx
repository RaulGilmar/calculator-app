import Button from '@/components/Button';
import Texto from '@/components/Text';
import { globalStyles } from '@/styles/GlobalStyles';
import React, { useState } from 'react';
import { View } from 'react-native';

const CalculatorApp = () => {
  const [currentNumber, setCurrentNumber] = useState('0');
  const [operation, setOperation] = useState('');

  const handlePress = (value: string) => {
    // Limita la cantidad de dígitos
    if (currentNumber.length >= 40) {
      // Si ya tiene 40 dígitos, no permite agregar más
      return; 
    }  

    if (value === '.') {
      // Si el número actual ya contiene un punto, no hace nada
      if (currentNumber.includes('.')) {
        return;
      }
    }

    if (currentNumber === '0' && !isNaN(Number(value))) {
      setCurrentNumber(value);
    } 
    else {
    setCurrentNumber(prev => prev + value);
    }
  };

  const handleOperator = (operator: string) => {
    if (operation) {
      // Si ya había una operación, calcula primero
      try {
        const result = eval(operation + currentNumber);
        setOperation(result + ' ' + operator);
        setCurrentNumber('0');
      } 
      catch {
      setCurrentNumber('Error');
      setOperation('');
      }
    } 
    else {
    setOperation(currentNumber + ' ' + operator);
    setCurrentNumber('0');
    }
  };

  const handleClear = () => {
    setCurrentNumber('0');
    setOperation('');
  };

  const handleEqual = () => {
    try {
      const result = eval(operation + currentNumber);
      setCurrentNumber(String(result));
      setOperation('');
    } 
    catch {
      setCurrentNumber('Error');
    }
  };

  const handleBackspace = () => {
    if (currentNumber !== '0') {
      setCurrentNumber(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
    } else if (operation) {
    // Borra el operador y vuelve el número previo a currentNumber
    const parts = operation.trim().split(' ');
    const lastNumber = parts[0] || '0';
    setOperation('');
    setCurrentNumber(lastNumber);
  }
};

  return (
    <View style={globalStyles.container}>
      <View style={globalStyles.display}>
        <Texto variant="t2" numberOfLines={1} adjustsFontSizeToFit >
          {operation}
        </Texto>
        <Texto variant="t1" numberOfLines={1} adjustsFontSizeToFit >
          {currentNumber}
        </Texto>
      </View>
      
      <View style={globalStyles.buttonsContainer}>
        <View style={globalStyles.row}>
          <Button label="." press={() => handlePress('.')} position="left" />
          <Button label="⌫" press={handleBackspace} position="right" />
        </View>

        <View style={globalStyles.row}>
          <Button label="7" press={() => handlePress('7')} position="left" />
          <Button label="8" press={() => handlePress('8')} position="left" />
          <Button label="9" press={() => handlePress('9')} position="left" />
          <Button label="/" press={() => handleOperator('/')} position="right" />
        </View>

        <View style={globalStyles.row}>
          <Button label="4" press={() => handlePress('4')} position="left" />
          <Button label="5" press={() => handlePress('5')} position="left" />
          <Button label="6" press={() => handlePress('6')} position="left" />
          <Button label="*" press={() => handleOperator('*')} position="right" />
        </View>

        <View style={globalStyles.row}>
          <Button label="1" press={() => handlePress('1')} position="left" />
          <Button label="2" press={() => handlePress('2')} position="left" />
          <Button label="3" press={() => handlePress('3')} position="left" />
          <Button label="-" press={() => handleOperator('-')} position="right" />
        </View>

        <View style={globalStyles.row}>
          <Button label="C" press={handleClear} position="left" />
          <Button label="0" press={() => handlePress('0')} position="left" />
          <Button label="=" press={handleEqual} position="left" />
          <Button label="+" press={() => handleOperator('+')} position="right" />
        </View>
      </View>
    </View>
  );
};

export default CalculatorApp;
