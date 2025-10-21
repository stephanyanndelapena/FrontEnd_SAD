import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import Homepage from './pages/Homepage' ;
import StudentsList from './pages/StudentsList';
import AddStudent from './pages/AddStudent';

const Stack=createNativeStackNavigator();

export default function Dashboard(){
    return(
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen name="Home" component={Homepage}/>
                <Stack.Screen name="StudentsList" component={StudentsList}/>
                <Stack.Screen name="AddStudent" component={AddStudent}/>
            </Stack.Navigator>
        </NavigationContainer>
    )
}