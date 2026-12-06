import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Edit({ navigation, route }) {
    const [foodName, setFoodName] = useState(route.params.key);
    const [calories, setCalories] = useState(String(route.params.calories));

    const setData = async (value) => {
        await AsyncStorage.setItem('caloriedata', value);
        navigation.navigate('Home');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Food Name:</Text>
            <TextInput
                style={styles.input}
                value={foodName}
                onChangeText={(text) => setFoodName(text)}
            />

            <Text style={styles.label}>Calories (kcal):</Text>
            <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={calories}
                onChangeText={(text) => setCalories(text)}
            />

            {/* save and delete side by side */}
            <View style={styles.buttonRow}>
                <View style={styles.buttonItem}>
                    <Button
                        title="Save"
                        onPress={() => {
                            if (foodName === '' || calories === '') {
                                Alert.alert('Please enter food name and calories');
                                return;
                            }

                            let mydata = JSON.parse(route.params.datastring);
                            let indexnum = 0;
                            if (route.params.type === 'Lunch') {
                                indexnum = 1;
                            } else if (route.params.type === 'Dinner') {
                                indexnum = 2;
                            }

                            mydata[indexnum].data[route.params.index].key = foodName;
                            mydata[indexnum].data[route.params.index].calories = Number(calories);

                            let stringdata = JSON.stringify(mydata);
                            setData(stringdata);
                        }}
                    />
                </View>

                <View style={styles.buttonItem}>
                    <Button
                        title="Delete"
                        color="#e74c3c"
                        onPress={() => {
                            Alert.alert('Are you sure?', 'Delete this item?', [
                                {
                                    text: 'Yes',
                                    onPress: () => {
                                        let mydata = JSON.parse(route.params.datastring);
                                        let indexnum = 0;
                                        if (route.params.type === 'Lunch') {
                                            indexnum = 1;
                                        } else if (route.params.type === 'Dinner') {
                                            indexnum = 2;
                                        }

                                        mydata[indexnum].data.splice(route.params.index, 1);

                                        let stringdata = JSON.stringify(mydata);
                                        setData(stringdata);
                                    },
                                },
                                { text: 'No' },
                            ]);
                        }}
                    />
                </View>
            </View>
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
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 5,
    },
    buttonItem: {
        flex: 1,
        marginHorizontal: 4,
    },
});