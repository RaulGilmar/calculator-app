import { StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
    backgroundColor: Colors.background,
    marginBottom: 60,
  },
  display: {
    alignItems: 'flex-end',
    marginBottom: 20,    
  },
  buttonsContainer: {
    flexDirection: 'column',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  background: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  t1: {
    fontSize: 60,
    color: Colors.text,
    fontFamily: 'SpaceMono',
  },
  t2: {
    fontSize: 30,
    color: Colors.text,
    fontFamily: 'SpaceMono',
  },
});