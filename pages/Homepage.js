import * as React from 'react';
import { View, Text, Button, Image } from 'react-native';

export default function Homepage({ navigation }) {
  return (
    <View>
        <Button
        title="View Students"
        onPress={() => navigation.navigate('StudentsList')}
        />
        <Button
        title="Add Student"
        onPress={() => navigation.navigate('AddStudent')}
        />
    </View>
  );
}