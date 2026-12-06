import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Add({ navigation, route }) {
    const [foodName, setFoodName] = useState('');
    const [calories, setCalories] = useState('');
    const [category, setCategory] = useState('Breakfast');

    const setData = async (value) => {
        await AsyncStorage.setItem('caloriedata', value);
        navigation.navigate('Home');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Food Name:</Text>
            <TextInput
                style={styles.input}
                placeholder="e.g. Chicken Rice"
                value={foodName}
                onChangeText={(text) => setFoodName(text)}
            />

            <Text style={styles.label}>Calories (kcal):</Text>
            <TextInput
                style={styles.input}
                placeholder="e.g. 600"
                keyboardType="numeric"
                value={calories}
                onChangeText={(text) => setCalories(text)}
            />

            {/* category picker, selected one turns blue */}
            <Text style={styles.label}>Category:</Text>
            <View style={styles.categoryRow}>
                <TouchableOpacity
                    style={[styles.categoryBox, category === 'Breakfast' && styles.categorySelected]}
                    onPress={() => setCategory('Breakfast')}
                >
                    <Text style={[styles.categoryText, category === 'Breakfast' && styles.categoryTextSelected]}>Breakfast</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.categoryBox, category === 'Lunch' && styles.categorySelected]}
                    onPress={() => setCategory('Lunch')}
                >
                    <Text style={[styles.categoryText, category === 'Lunch' && styles.categoryTextSelected]}>Lunch</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.categoryBox, category === 'Dinner' && styles.categorySelected]}
                    onPress={() => setCategory('Dinner')}
                >
                    <Text style={[styles.categoryText, category === 'Dinner' && styles.categoryTextSelected]}>Dinner</Text>
                </TouchableOpacity>
            </View>

            <Button
                title="Submit"
                onPress={() => {
                    if (foodName === '' || calories === '') {
                        Alert.alert('Please enter food name and calories');
                        return;
                    }

                    let mydata = JSON.parse(route.params.datastring);
                    let indexnum = 0;
                    if (category === 'Lunch') {
                        indexnum = 1;
                    } else if (category === 'Dinner') {
                        indexnum = 2;
                    }

                    let newItem = {
                        key: foodName,
                        calories: Number(calories),
                    };

                    mydata[indexnum].data.push(newItem);
                    let stringdata = JSON.stringify(mydata);
                    setData(stringdata);
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 12,
        backgroundColor: '#f8f9fa',
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 6,
    },
    input: {
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#dcdde1',
        borderRadius: 6,
        padding: 10,
        marginBottom: 15,
    },
    categoryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    categoryBox: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#dcdde1',
        borderRadius: 6,
        paddingVertical: 10,
        marginHorizontal: 4,
    },
    categorySelected: {
        backgroundColor: '#2e86de',
        borderColor: '#2e86de',
    },
    categoryText: {
        fontSize: 15,
    },
    categoryTextSelected: {
        color: '#ffffff',
        fontWeight: 'bold',
    },
});