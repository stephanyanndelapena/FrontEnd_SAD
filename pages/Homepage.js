import * as React from 'react';
import { View, Button } from 'react-native'; 
import styles from '../styles';

export default function Homepage({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.buttonWrap}>
        <Button
          title="View Students"
          onPress={() => navigation.navigate('StudentsList')}
        />
      </View>
      <View style={styles.buttonWrap}>
        <Button
          title="Add Student"
          onPress={() => navigation.navigate('AddStudent')}
        />
      </View>
    </View>
  );
}