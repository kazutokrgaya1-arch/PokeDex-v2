// App.js - navigation (tabs + stack) and the shared state (Context) live here
import React from "react";
import { View, Text, ActivityIndicator } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "./screens/HomeScreen";
import PokemonListScreen from "./screens/PokemonListScreen";
import PokemonDetailsScreen from "./screens/PokemonDetailsScreen";
import TeamScreen from "./screens/TeamScreen";
import Toast from "./components/Toast";
import Pokeball from "./components/Pokeball";
import { AppProvider, useApp } from "./context/AppContext";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// [icon when selected, icon when not selected]
const TAB_ICONS = {
  Home: ["home", "home-outline"],
  List: ["grid", "grid-outline"],
  Team: ["people", "people-outline"],
};

// ADVANCED NAVIGATION (1): bottom tabs -> Home | Pokédex | Team
function MainTabs() {
  const { team } = useApp(); // the Team tab shows a badge with the team size

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#E3350D",
        tabBarInactiveTintColor: "#8A90A6",
        tabBarLabelStyle: { fontSize: 12, fontWeight: "700" },
        tabBarStyle: { borderTopWidth: 0, elevation: 14, shadowColor: "#1D2033", shadowOpacity: 0.1, shadowRadius: 12 },
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons name={TAB_ICONS[route.name][focused ? 0 : 1]} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="List" component={PokemonListScreen} options={{ title: "Pokédex" }} />
      <Tab.Screen
        name="Team"
        component={TeamScreen}
        options={{ tabBarBadge: team.length > 0 ? team.length : undefined, tabBarBadgeStyle: { backgroundColor: "#E3350D" } }}
      />
    </Tab.Navigator>
  );
}

function AppContent() {
  const { isLoaded } = useApp();

  // UI FEEDBACK: loading screen while the saved data is read from the phone
  if (!isLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: "#E3350D", alignItems: "center", justifyContent: "center" }}>
        <Pokeball size={90} opacity={1} />
        <Text style={{ color: "#FFFFFF", fontSize: 28, fontWeight: "900", marginTop: 16 }}>PokéDex</Text>
        <ActivityIndicator color="#FFFFFF" style={{ marginTop: 20 }} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {/* ADVANCED NAVIGATION (2): a stack that holds the tabs + the screens that open on top of them */}
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#F4F5F9" } }}>
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="Details" component={PokemonDetailsScreen} />
          {/* The same list screen, opened on top of the tabs to choose a team member */}
          <Stack.Screen name="Pick" component={PokemonListScreen} initialParams={{ pickMode: true }} />
        </Stack.Navigator>
      </NavigationContainer>
      <Toast />
    </View>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
