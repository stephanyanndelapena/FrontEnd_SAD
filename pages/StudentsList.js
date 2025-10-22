import { View, Text, FlatList, Button } from "react-native"; 
import axios from "axios";
import { useState, useEffect } from "react";
import styles from '../styles';

export default function StudentsList({ navigation }) {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        axios.get("http://127.0.0.1:8000/studentapi/students/")
            .then(res => {
                setStudents(res.data);
            })
            .catch(err => {
                console.error(err);
            });
    }, []);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Student List</Text>
            <View style={{ width: '100%' }}>
                <FlatList
                    data={students}
                    keyExtractor={(item) => item.student_id.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.flatListItem}>
                            <Text>Student ID: {item.student_id}</Text>
                            <Text>Full Name: {item.full_name}</Text>
                            <Text>Course: {item.course}</Text>
                            <Text>Year Level: {item.year_level}</Text>
                        </View>
                    )}
                />
            </View>
            <View style={styles.buttonWrap}>
                <Button title="Homepage" onPress={() => navigation.navigate("Home")} />
            </View>
        </View>
    );
}