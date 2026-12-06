# C346 CA1 Calorie Tracker

A simple React Native app to track the food I eat in a day and how many calories it adds up to. Food is grouped into Breakfast, Lunch and Dinner, and I can add, edit and delete items. The app then tells me if I'm over the recommended daily intake.

Made for C346 CA1 at Republic Polytechnic.

## Screenshots

| Home | Add Food | Edit Food | Total Calories |
|---|---|---|---|
| ![Home](screenshots/home.png) | ![Add Food](screenshots/add.png) | ![Edit Food](screenshots/edit.png) | ![Total](screenshots/total.png) |

## Features

- **Food list by meal:** uses a SectionList to group food into Breakfast, Lunch and Dinner, each with its own coloured header
- **Add food:** enter a food name and calories, then pick a meal
- **Edit food:** tap any food on the Home screen to change its name or calories
- **Delete food:** delete a food from the Edit screen
- **Total calories:** adds up all the food and shows if it's over the recommended intake for men (2000 kcal) and women (1600 kcal)

### Extra features

- **Saves data:** uses AsyncStorage, so the food list stays even after closing the app
- **Reset button:** clears the saved data and goes back to the default list
- **Delete confirmation:** asks "Are you sure?" before deleting a food
- **Input check:** shows an alert if the food name or calories is left empty

## Built with

- React Native (Expo)
- React Navigation (Native Stack)
- AsyncStorage
- StyleSheet and Flexbox

## How to run

```bash
npm install
npx expo start
```

Then open it on an Android emulator or scan the QR code with Expo Go.
