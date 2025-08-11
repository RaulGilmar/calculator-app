import { Colors } from '@/constants/Colors';
import { globalStyles } from '@/styles/GlobalStyles';
import React from 'react';
import { Text, TextProps } from 'react-native';

interface Props extends TextProps {
  variant?: 't1' | 't2';
  fondo?: string;
}

const Texto = ({ children, variant = 't1', fondo = Colors.transparent, ...rest }: Props) => {
  return (
    <Text
      style={[
        { color: Colors.text, fontFamily: 'SpaceMono', backgroundColor: fondo },
        variant === 't1' && globalStyles.t1,
        variant === 't2' && globalStyles.t2,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
};

export default Texto;
