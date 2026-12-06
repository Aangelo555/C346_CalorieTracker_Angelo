import React, { useState, useEffect } from 'react';
import { View, Text, Button, SectionList, TouchableOpacity, Alert, StyleSheet, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { datasource } from './Data';

export default function Home({ navigation }) {
    const [mydata, setMydata] = useState([]);

    const getData = async () => {
        let datastr = await AsyncStorage.getItem("caloriedata");
        if (datastr != null) {
            let jsondata = JSON.parse(datastr);
            setMydata(jsondata);
        } else {
            setMydata(datasource);
        }
    };

    useEffect(() => {
        getData();
    }, []);

    const renderItem = ({ item, index, section }) => {
        return (
            <TouchableOpacity
                style={styles.itemRow}
                onPress={() => {
                    let datastr = JSON.stringify(mydata);
                    navigation.navigate("Edit", {
                        index: index,
                        type: section.title,
                        key: item.key,
                        calories: item.calories,
                        datastring: datastr,
                    });
                }}
            >
                <Text style={styles.foodText}>{item.key}</Text>
                <View style={styles.calorieBadge}>
                    <Text style={styles.calorieText}>{item.calories} kcal</Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar />

            {/* page title */}
            <Text style={styles.pageTitle}>Today's Meals</Text>
            <Text style={styles.subTitle}>Tap a food to edit or delete it</Text>

            {/* buttons side by side */}
            <View style={styles.buttonRow}>
                <View style={styles.buttonItem}>
                    <Button
                        title="Add Food"
                        onPress={() => {
                            let datastr = JSON.stringify(mydata);
                            navigation.navigate("Add", { datastring: datastr });
                        }}
                    />
                </View>

                <View style={styles.buttonItem}>
                    <Button
                        title="Total"
                        color="#2e86de"
                        onPress={() => {
                            let total = 0;
                            for (let i = 0; i < mydata.length; i++) {
                                for (let j = 0; j < mydata[i].data.length; j++) {
                                    total = total + Number(mydata[i].data[j].calories);
                                }
                            }

                            let status = "";
                            if (total > 2000) {
                                status = "Exceeded daily intake for men (2000) and women (1600).";
                            } else if (total > 1600) {
                                status = "Within intake for men (2000), exceeded for women (1600).";
                            } else {
                                status = "Below recommended daily intake for men (2000) and women (1600).";
                            }

                            Alert.alert("Total Calories: " + total, status);
                        }}
                    />
                </View>

                <View style={styles.buttonItem}>
                    <Button
                        title="Reset"
                        color="#e74c3c"
                        onPress={() => {
                            Alert.alert("Reset Data", "Reset food list back to default?", [
                                {
                                    text: "Yes",
                                    onPress: async () => {
                                        await AsyncStorage.removeItem("caloriedata");
                                        setMydata(datasource);
                                    },
                                },
                                { text: "No" },
                            ]);
                        }}
                    />
                </View>
            </View>

            <SectionList
                sections={mydata}
                renderItem={renderItem}
                renderSectionHeader={({ section: { title, bgcolor } }) => (
                    <Text style={[styles.headerText, { backgroundColor: bgcolor }]}>{title}</Text>
                )}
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
    pageTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2f3640',
        marginHorizontal: 4,
    },
    subTitle: {
        fontSize: 14,
        color: '#7f8c8d',
        marginHorizontal: 4,
        marginBottom: 12,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    buttonItem: {
        flex: 1,
        marginHorizontal: 4,
    },
    headerText: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#2f3640',
        paddingVertical: 8,
        paddingHorizontal: 12,
        marginTop: 14,
        marginBottom: 4,
        borderRadius: 8,
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#dcdde1',
        borderRadius: 8,
        paddingVertical: 14,
        paddingHorizontal: 12,
        marginVertical: 4,
    },
    foodText: {
        fontSize: 16,
        color: '#2f3640',
    },
    calorieBadge: {
        backgroundColor: '#f1f2f6',
        borderRadius: 12,
        paddingVertical: 4,
        paddingHorizontal: 10,
    },
    calorieText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#2f3640',
    },
});