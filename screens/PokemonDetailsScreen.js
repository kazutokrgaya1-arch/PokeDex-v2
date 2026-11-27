// screens/PokemonDetailsScreen.js - shows one Pokémon
// It loads LIVE data (stats, abilities, size) from the PokéAPI with fetch.
import React, { useState, useEffect } from "react";
import { View, Text, Image, ScrollView, TouchableOpacity, StatusBar, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import common from "../styles/commonStyles";
import styles from "../styles/detailsStyles";
import { getTypeColor, GRAY, RED } from "../styles/theme";
import { pokemonData, getTotalStats } from "../data/pokemonData";
import Pokeball from "../components/Pokeball";
import TeamButton from "../components/TeamButton";
import EvolutionChart from "../components/EvolutionChart";
import { useApp } from "../context/AppContext";

const TABS = ["About", "Stats", "Evolution"];

// "special-attack" -> "Special attack"
function formatName(text) {
  const spaced = text.replace("-", " ");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

// Picks the information we need out of the API answer
function readLiveData(data) {
  const stats = {};
  for (let i = 0; i < data.stats.length; i++) {
    stats[data.stats[i].stat.name] = data.stats[i].base_stat;
  }
  return {
    stats: { hp: stats["hp"], attack: stats["attack"], defense: stats["defense"], speed: stats["speed"] },
    abilities: data.abilities.map((a) => formatName(a.ability.name)),
    height: (data.height / 10).toFixed(1) + " m",   // API gives decimetres
    weight: (data.weight / 10).toFixed(1) + " kg",  // API gives hectograms
  };
}

// One stat row with a progress bar (150 is treated as the maximum)
function StatBar({ label, value, color }) {
  const percent = Math.min((value / 150) * 100, 100) + "%";
  return (
    <View style={common.statRow}>
      <Text style={common.statName}>{label}</Text>
      <Text style={common.statValue}>{value}</Text>
      <View style={styles.barBackground}>
        <View style={[styles.barFill, { width: percent, backgroundColor: color }]} />
      </View>
    </View>
  );
}

// One small info box (Height, Weight, Category)
function InfoBox({ label, value }) {
  return (
    <View style={styles.infoBox}>
      <Text style={common.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

// Small line that tells the user where the data comes from
function DataStatus({ isLoading, hasError, isLive, onRetry }) {
  if (isLoading) {
    return (
      <View style={styles.statusRow}>
        <ActivityIndicator size="small" color={GRAY} />
        <Text style={[styles.statusText, { marginLeft: 8 }]}>Loading live data...</Text>
      </View>
    );
  }
  if (hasError) {
    return (
      <View style={styles.statusRow}>
        <View style={[styles.statusDot, { backgroundColor: "#E3A008" }]} />
        <Text style={styles.statusText}>Offline - showing saved data</Text>
        <TouchableOpacity onPress={onRetry}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }
  if (isLive) {
    return (
      <View style={styles.statusRow}>
        <View style={[styles.statusDot, { backgroundColor: "#2EAD5B" }]} />
        <Text style={styles.statusText}>Live data from PokéAPI</Text>
      </View>
    );
  }
  return null;
}

function PokemonDetailsScreen({ navigation, route }) {
  // The selected Pokémon arrives through navigation parameters
  const pokemon = route.params.pokemon;
  const color = getTypeColor(pokemon.type);

  // Shared state from the Context: favorites + toast messages
  const { isFavorite, toggleFavorite, showToast } = useApp();
  const favorite = isFavorite(pokemon.id);

  function handleFavorite() {
    toggleFavorite(pokemon.id);
    showToast(favorite ? "Removed from favorites" : pokemon.name + " saved to favorites");
  }

  // STATE
  const [tab, setTab] = useState("About");
  const [live, setLive] = useState(null);          // data from the API
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  // DATA FETCHING: async function using fetch + await (try / catch / finally)
  const fetchLiveData = async () => {
    setIsLoading(true);
    setHasError(false);
    try {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon/" + pokemon.id);
      if (!response.ok) {
        throw new Error("Server error " + response.status);
      }
      const data = await response.json();
      setLive(readLiveData(data));
    } catch (error) {
      console.log("Error fetching Pokémon:", error);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  // useEffect with [pokemon.id]: runs when the screen Mounts, and again
  // only if the Pokémon id changes (Update phase).
  useEffect(() => {
    fetchLiveData();
  }, [pokemon.id]);

  // Use live data when we have it, otherwise the saved local data
  const stats = live ? live.stats : pokemon.stats;
  const abilities = live ? live.abilities : pokemon.abilities;
  const height = live ? live.height : pokemon.height;
  const weight = live ? live.weight : pokemon.weight;

  // Find the position of this Pokémon so we can show Previous / Next
  let index = 0;
  for (let i = 0; i < pokemonData.length; i++) {
    if (pokemonData[i].id === pokemon.id) {
      index = i;
    }
  }
  const total = pokemonData.length;
  const previous = pokemonData[(index - 1 + total) % total];
  const next = pokemonData[(index + 1) % total];

  function openPokemon(p) {
    navigation.replace("Details", { pokemon: p });
  }

  return (
    <ScrollView style={common.screen} showsVerticalScrollIndicator={false} bounces={false}>
      <StatusBar barStyle="light-content" />

      {/* Colored header */}
      <View style={[styles.detailsHero, { backgroundColor: color }]}>
        <Pokeball size={320} style={{ position: "absolute", top: 70, alignSelf: "center" }} />
        <TouchableOpacity style={[common.backButton, styles.detailsBack]} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity style={[common.backButton, styles.detailsHeart]} onPress={handleFavorite}>
          <Ionicons name={favorite ? "heart" : "heart-outline"} size={22} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.detailsNumber}>#{String(pokemon.id).padStart(3, "0")}</Text>
        <Image source={pokemon.image} style={styles.detailsImage} resizeMode="contain" />
        <Text style={styles.detailsName}>{pokemon.name}</Text>
        <View style={styles.detailsBadge}>
          <Text style={common.badgeText}>{pokemon.type}</Text>
        </View>
      </View>

      {/* Light sheet */}
      <View style={styles.sheet}>
        <TeamButton pokemon={pokemon} />

        <View style={[styles.infoRow, { marginTop: 14 }]}>
          <InfoBox label="Height" value={height} />
          <InfoBox label="Weight" value={weight} />
          <InfoBox label="Category" value={pokemon.category.replace(" Pokémon", "")} />
        </View>

        {/* Tabs */}
        <View style={styles.tabBar}>
          {TABS.map((name) => (
            <TouchableOpacity
              key={name}
              style={[styles.tabItem, tab === name && { backgroundColor: color }]}
              onPress={() => setTab(name)}
              activeOpacity={0.85}
            >
              <Text style={[styles.tabText, tab === name && styles.tabTextActive]}>{name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* CONDITIONAL RENDERING (from the Lifecycle slides):
            only the chosen tab is Mounted; the others are Unmounted. */}
        {tab === "About" && (
          <View>
            <View style={common.card2}>
              <Text style={common.cardTitle}>About</Text>
              <Text style={common.description}>{pokemon.description}</Text>
            </View>
            <View style={common.card2}>
              <Text style={common.cardTitle}>Abilities</Text>
              <View style={common.abilityRow}>
                {abilities.map((name) => (
                  <View key={name} style={[styles.ability, { backgroundColor: color + "26" }]}>
                    <Text style={[styles.abilityText, { color: color }]}>{name}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}

        {tab === "Stats" && (
          <View style={common.card2}>
            <Text style={common.cardTitle}>Base Stats</Text>
            <DataStatus isLoading={isLoading} hasError={hasError} isLive={live !== null} onRetry={fetchLiveData} />
            <StatBar label="HP" value={stats.hp} color={color} />
            <StatBar label="Attack" value={stats.attack} color={color} />
            <StatBar label="Defense" value={stats.defense} color={color} />
            <StatBar label="Speed" value={stats.speed} color={color} />
            <View style={styles.totalRow}>
              <Text style={common.statName}>Total</Text>
              <Text style={[common.statValue, { color: color, width: 60, textAlign: "right" }]}>{getTotalStats({ stats: stats })}</Text>
            </View>
          </View>
        )}

        {tab === "Evolution" && <EvolutionChart pokemon={pokemon} color={color} onSelect={openPokemon} />}

        {/* Previous / Next */}
        <View style={styles.navRow}>
          <TouchableOpacity style={styles.navButton} onPress={() => openPokemon(previous)} activeOpacity={0.85}>
            <Ionicons name="chevron-back" size={20} color={color} />
            <View style={{ marginLeft: 6 }}>
              <Text style={styles.navSmall}>Previous</Text>
              <Text style={styles.navName}>{previous.name}</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.navButton, { justifyContent: "flex-end" }]} onPress={() => openPokemon(next)} activeOpacity={0.85}>
            <View style={{ marginRight: 6, alignItems: "flex-end" }}>
              <Text style={styles.navSmall}>Next</Text>
              <Text style={styles.navName}>{next.name}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={color} />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

export default PokemonDetailsScreen;
