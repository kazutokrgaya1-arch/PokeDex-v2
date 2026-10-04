// App.js - navigation lives here
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./screens/HomeScreen";
import PokemonListScreen from "./screens/PokemonListScreen";
import PokemonDetailsScreen from "./screens/PokemonDetailsScreen";
import TeamScreen from "./screens/TeamScreen";
import { loadTeam } from "./data/teamStore";

// Load the saved team from the phone once, when the app starts
loadTeam();

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#F4F5F9" } }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="List" component={PokemonListScreen} />
        <Stack.Screen name="Details" component={PokemonDetailsScreen} />
        <Stack.Screen name="Team" component={TeamScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
