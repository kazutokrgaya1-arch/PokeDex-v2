// context/AppContext.js - shared state for the WHOLE app (Context API)
// Any screen can call useApp() to read or change the team, the favorites and the toast message.
// The team and favorites are saved on the phone with AsyncStorage (local data persistence).
import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const TEAM_KEY = "pokedex_my_team";
const FAVORITES_KEY = "pokedex_favorites";
const MAX_TEAM = 6;

const AppContext = createContext(null);

function AppProvider({ children }) {
  // STATE shared by every screen
  const [team, setTeam] = useState([]);           // Pokémon ids, for example [25, 6]
  const [favorites, setFavorites] = useState([]); // Pokémon ids
  const [isLoaded, setIsLoaded] = useState(false);
  const [toast, setToast] = useState(null);       // { text, id } or null

  // 1. LOAD from the phone: [] = runs ONCE when the app starts (Mounting)
  useEffect(() => {
    const loadSavedData = async () => {
      try {
        const savedTeam = await AsyncStorage.getItem(TEAM_KEY);
        const savedFavorites = await AsyncStorage.getItem(FAVORITES_KEY);
        if (savedTeam) setTeam(JSON.parse(savedTeam));
        if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
      } catch (error) {
        console.log("Error loading saved data:", error);
      } finally {
        setIsLoaded(true); // hides the loading splash
      }
    };
    loadSavedData();
  }, []);

  // 2. SAVE to the phone: runs again whenever the team changes (dependency array)
  useEffect(() => {
    if (!isLoaded) return;
    const saveTeam = async () => {
      try {
        await AsyncStorage.setItem(TEAM_KEY, JSON.stringify(team));
      } catch (error) {
        console.log("Error saving team:", error);
      }
    };
    saveTeam();
  }, [team, isLoaded]);

  // 3. SAVE favorites: runs whenever the favorites change
  useEffect(() => {
    if (!isLoaded) return;
    const saveFavorites = async () => {
      try {
        await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
      } catch (error) {
        console.log("Error saving favorites:", error);
      }
    };
    saveFavorites();
  }, [favorites, isLoaded]);

  // 4. UI FEEDBACK: the toast hides itself after 2 seconds.
  // The returned function is the cleanup (Unmounting): it cancels the old timer.
  useEffect(() => {
    if (toast === null) return;
    const timer = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  function showToast(text) {
    setToast({ text: text, id: Date.now() });
  }

  // ----- team -----
  function isInTeam(id) {
    return team.indexOf(id) !== -1;
  }
  // Returns "added", "exists" or "full"
  function addToTeam(id) {
    if (isInTeam(id)) return "exists";
    if (team.length >= MAX_TEAM) return "full";
    setTeam(team.concat([id]));
    return "added";
  }
  function removeFromTeam(id) {
    setTeam(team.filter((x) => x !== id));
  }
  function clearTeam() {
    setTeam([]);
  }

  // ----- favorites -----
  function isFavorite(id) {
    return favorites.indexOf(id) !== -1;
  }
  function toggleFavorite(id) {
    if (isFavorite(id)) {
      setFavorites(favorites.filter((x) => x !== id));
    } else {
      setFavorites(favorites.concat([id]));
    }
  }

  const value = {
    team, favorites, isLoaded, toast,
    showToast, isInTeam, addToTeam, removeFromTeam, clearTeam, isFavorite, toggleFavorite,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Screens call this one line to get everything
function useApp() {
  return useContext(AppContext);
}

export { AppProvider, useApp, MAX_TEAM };