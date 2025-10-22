import { View, Text, Button, TextInput, ActivityIndicator, Alert } from 'react-native';
import { useState } from "react";
import axios from 'axios';
import styles from '../styles';

export default function AddStudent({ navigation }) {
    const [formData, setFormData] = useState({
        full_name: '',
        course: '',
        year_level: ''
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async () => {
        setLoading(true);
        setSuccess(false);
        try {
            const response = await axios.post("http://127.0.0.1:8000/studentapi/students/add/", formData);
            setSuccess(true);
            Alert.alert("Success", "User registered successfully!");
        } catch (error) {
            Alert.alert("Error", JSON.stringify(error.response?.data || "Something went wrong"));
        } finally {
            setLoading(false);
        }
    }

    const handleChange = (field, value) => {
        setFormData({ ...formData, [field]: value });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add Student</Text>
            <TextInput
                style={styles.input}
                placeholder='Student ID'
                value={formData.student_id}
                onChangeText={(text) => handleChange("student_id", text)}
            />
            <TextInput
                style={styles.input}
                placeholder='Full Name'
                value={formData.full_name}
                onChangeText={(text) => handleChange("full_name", text)}
            />
            <TextInput
                style={styles.input}
                placeholder='Course'
                value={formData.course}
                onChangeText={(text) => handleChange("course", text)}
            />
            <TextInput
                style={styles.input}
                placeholder='Year Level'
                value={formData.year_level}
                onChangeText={(text) => handleChange("year_level", text)}
            />

            <View style={styles.buttonWrap}>
                <Button title="Submit" onPress={handleSubmit} disabled={loading} />
            </View>

            {loading && (
                <ActivityIndicator size="large" style={{ marginTop: 20 }} />
            )}

            {success && (
                <Text style={[styles.centerText, { color: "green", fontSize: 18, marginTop: 20 }]}>
                    Data successfully submitted!
                </Text>
            )}

            <View style={styles.buttonWrap}>
                <Button title="Student List" onPress={() => navigation.navigate("StudentsList")} />
            </View>
        </View>
    );
};