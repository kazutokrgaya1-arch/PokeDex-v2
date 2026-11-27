// screens/HomeScreen.js - first screen of the app
// Layout (top to bottom): Header + search -> Statistics strip -> Pokémon of the Day
//                         -> Explore button -> Browse by Type -> My Team
import React, { useState, useEffect } from "react";
import { View, Text, Image, TouchableOpacity, ScrollView, StatusBar, ActivityIndicator, RefreshControl } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import common from "../styles/commonStyles";
import styles from "../styles/homeStyles";
import { getTypeColor, GRAY, RED } from "../styles/theme";
import { pokemonData, getAllTypes } from "../data/pokemonData";
import Pokeball from "../components/Pokeball";
import TeamPreview from "../components/TeamPreview";

// Title of a section, with an optional link on the right
function SectionHeader({ title, action, onAction }) {
  return (
    <View style={styles.sectionRow}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action ? (
        <TouchableOpacity onPress={onAction}>
          <Text style={styles.actionText}>{action}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

// One column of the statistics strip: icon, number, label
function StatItem({ icon, value, label, children }) {
  return (
    <View style={styles.statCol}>
      <View style={styles.statIcon}>
        <Ionicons name={icon} size={20} color={RED} />
      </View>
      {children ? children : (
        <Text style={styles.statBig} numberOfLines={1} adjustsFontSizeToFit>{value}</Text>
      )}
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function HomeScreen({ navigation }) {
  const types = getAllTypes();
  const featured = pokemonData[new Date().getDate() % pokemonData.length];
  const featuredColor = getTypeColor(featured.type);

  // STATE: the live number of Pokémon from the internet
  const [liveCount, setLiveCount] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [isRefreshing, setIsRefreshing] = useState(false);

  // DATA FETCHING: async function using fetch + await (try / catch / finally)
  const loadLiveCount = async () => {
    try {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1");
      if (!response.ok) {
        throw new Error("Server error " + response.status);
      }
      const data = await response.json();
      setLiveCount(data.count); // state changes -> screen redraws (Update phase)
    } catch (error) {
      console.log("Error fetching Pokémon count:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // LIFECYCLE: empty array [] = run ONCE when the Home screen first appears (Mounting)
  useEffect(() => {
    loadLiveCount();
  }, []);

  // UI FEEDBACK: pull down on the screen to refresh the live number
  const onRefresh = async () => {
    setIsRefreshing(true);
    await loadLiveCount();
    setIsRefreshing(false);
  };

  // Button functions: they only call navigation
  // The tabs stay open in the background, so we always send the filter we want
  // ("ts" is a timestamp so the list notices every new request)
  function goToList() {
    navigation.navigate("List", { type: "All", ts: Date.now() });
  }
  function goToSearch() {
    navigation.navigate("List", { type: "All", ts: Date.now(), focus: Date.now() });
  }
  function goToType(type) {
    navigation.navigate("List", { type: type, ts: Date.now() });
  }
  function goToTeam() {
    navigation.navigate("Team");
  }
  function goToFeatured() {
    navigation.navigate("Details", { pokemon: featured });
  }

  // How many Pokémon have this type
  function countType(type) {
    let count = 0;
    for (let i = 0; i < pokemonData.length; i++) {
      if (pokemonData[i].type === type) count++;
    }
    return count;
  }

  return (
    <ScrollView
      style={common.screen}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} colors={[RED]} tintColor={RED} />}
    >
      <StatusBar barStyle="light-content" />

      {/* 1. HEADER + SEARCH */}
      <View style={[common.hero, styles.heroHome]}>
        <Pokeball size={240} style={{ position: "absolute", right: -80, bottom: -100 }} />
        <View style={styles.logoRow}>
          <Pokeball size={34} opacity={1} />
          <Text style={styles.logo}>PokéDex</Text>
        </View>
        <Text style={styles.subtitle}>Your Pokémon Encyclopedia</Text>
        <Text style={styles.welcome}>Welcome, Trainer! Find any Pokémon and build your dream team.</Text>
        <TouchableOpacity style={common.searchPill} onPress={goToSearch} activeOpacity={0.9}>
          <Ionicons name="search" size={20} color={GRAY} />
          <Text style={styles.searchText}>Search by name or number</Text>
        </TouchableOpacity>
      </View>

      <View style={common.content}>
        {/* 2. STATISTICS (floats over the header) */}
        <View style={styles.statsCard}>
          <StatItem icon="albums-outline" value={pokemonData.length} label="Pokédex" />
          <View style={styles.statDivider} />
          <StatItem icon="color-palette-outline" value={types.length} label="Types" />
          <View style={styles.statDivider} />
          <StatItem icon="star-outline" value={featured.name} label="Featured" />
          <View style={styles.statDivider} />
          <StatItem icon="globe-outline" label="Worldwide">
            {/* Conditional rendering: loading -> spinner, success -> number, failed -> dash */}
            {isLoading ? (
              <ActivityIndicator size="small" color={RED} style={{ marginTop: 10, marginBottom: 6 }} />
            ) : (
              <Text style={styles.statBig}>{liveCount !== null ? liveCount : "-"}</Text>
            )}
          </StatItem>
        </View>

        {/* 3. POKÉMON OF THE DAY */}
        <SectionHeader title="Pokémon of the Day" />
        <TouchableOpacity activeOpacity={0.92} onPress={goToFeatured} style={[styles.dayCard, { backgroundColor: featuredColor }]}>
          <Pokeball size={190} style={{ position: "absolute", right: -40, top: -30 }} />
          <View style={styles.dayRow}>
            <View style={styles.dayTextCol}>
              <Text style={styles.dayLabel}>FEATURED</Text>
              <Text style={styles.dayName}>{featured.name}</Text>
              <Text style={styles.dayNumber}>#{String(featured.id).padStart(3, "0")} · {featured.type}</Text>
              <View style={styles.dayButton}>
                <Text style={[styles.dayButtonText, { color: featuredColor }]}>View details</Text>
                <Ionicons name="chevron-forward" size={16} color={featuredColor} />
              </View>
            </View>
            <Image source={featured.image} style={styles.dayImg} resizeMode="contain" />
          </View>
        </TouchableOpacity>

        {/* 4. EXPLORE BUTTON */}
        <TouchableOpacity style={styles.exploreButton} onPress={goToList} activeOpacity={0.88}>
          <View style={styles.exploreIcon}>
            <Ionicons name="grid" size={22} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.exploreTitle}>Explore Pokémon</Text>
            <Text style={styles.exploreSub}>Browse all {pokemonData.length} Pokémon</Text>
          </View>
          <Ionicons name="arrow-forward" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        {/* 5. BROWSE BY TYPE */}
        <SectionHeader title="Browse by Type" action="See all" onAction={goToList} />
        <View style={styles.typeGrid}>
          {types.map((type) => (
            <View key={type} style={styles.typeCell}>
              <TouchableOpacity
                style={[styles.typeTile, { backgroundColor: getTypeColor(type) + "26" }]}
                onPress={() => goToType(type)}
                activeOpacity={0.85}
              >
                <View style={styles.typeTop}>
                  <View style={[styles.typeDot, { backgroundColor: getTypeColor(type) }]} />
                  <Text style={styles.typeTileName}>{type}</Text>
                </View>
                <Text style={styles.typeTileCount}>{countType(type)} Pokémon</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* 6. MY TEAM */}
        <SectionHeader title="My Team" action="Edit" onAction={goToTeam} />
        <TeamPreview navigation={navigation} />
      </View>
    </ScrollView>
  );
}

export default HomeScreen;
