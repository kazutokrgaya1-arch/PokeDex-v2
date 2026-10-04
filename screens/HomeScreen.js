// screens/HomeScreen.js - first screen of the app
// Layout (top to bottom): Header -> Quick actions -> Pokémon of the Day
//                         -> Browse by Type -> My Team -> Statistics
import React from "react";
import { View, Text, Image, TouchableOpacity, ScrollView, StatusBar } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles, { getTypeColor, GRAY, RED } from "../styles/styles";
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

function HomeScreen({ navigation }) {
  const types = getAllTypes();
  // "Pokémon of the Day" changes with the date
  const featured = pokemonData[new Date().getDate() % pokemonData.length];
  const featuredColor = getTypeColor(featured.type);

  // Button functions: they only call navigation
  function goToList() {
    navigation.navigate("List");
  }
  function goToSearch() {
    navigation.navigate("List", { focusSearch: true });
  }
  function goToType(type) {
    navigation.navigate("List", { type: type });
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
    <ScrollView style={styles.screen} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="light-content" />

      {/* 1. HEADER */}
      <View style={styles.hero}>
        <Pokeball size={230} style={styles.watermark} />
        <View style={styles.heroTop}>
          <View>
            <Text style={styles.logo}>PokéDex</Text>
            <Text style={styles.subtitle}>Your Pokémon Encyclopedia</Text>
          </View>
          <TouchableOpacity style={styles.teamIconBtn} onPress={goToTeam} activeOpacity={0.8}>
            <Ionicons name="people" size={22} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
        <Text style={styles.welcome}>Welcome, Trainer! Discover Pokémon, learn their types and build your team.</Text>
        <TouchableOpacity style={styles.searchPill} onPress={goToSearch} activeOpacity={0.9}>
          <Ionicons name="search" size={20} color={GRAY} />
          <Text style={styles.searchText}>Search by name or number</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* 2. QUICK ACTIONS */}
        <View style={[styles.tileRow, { marginTop: 4 }]}>
          <TouchableOpacity style={[styles.tile, { backgroundColor: RED }]} onPress={goToList} activeOpacity={0.88}>
            <View style={[styles.tileIcon, { backgroundColor: "#FFFFFF33" }]}>
              <Ionicons name="grid" size={22} color="#FFFFFF" />
            </View>
            <Text style={[styles.tileTitle, { color: "#FFFFFF" }]}>Explore Pokémon</Text>
            <Text style={[styles.tileSub, { color: "#FFD9D1" }]}>{pokemonData.length} in the Pokédex</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.tile, { backgroundColor: "#FFFFFF" }]} onPress={goToTeam} activeOpacity={0.88}>
            <View style={[styles.tileIcon, { backgroundColor: "#E3350D1A" }]}>
              <Ionicons name="people" size={22} color={RED} />
            </View>
            <Text style={styles.tileTitle}>My Team</Text>
            <Text style={styles.tileSub}>Build your six</Text>
          </TouchableOpacity>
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
            <Image source={{ uri: featured.image }} style={styles.dayImg} resizeMode="contain" />
          </View>
        </TouchableOpacity>

        {/* 4. BROWSE BY TYPE */}
        <SectionHeader title="Browse by Type" action="See all" onAction={goToList} />
        <View style={styles.typeGrid}>
          {types.map((type) => (
            <View key={type} style={styles.typeCell}>
              <TouchableOpacity style={[styles.typeTile, { backgroundColor: getTypeColor(type) }]} onPress={() => goToType(type)} activeOpacity={0.85}>
                <Text style={styles.typeTileName}>{type}</Text>
                <Text style={styles.typeTileCount}>{countType(type)} Pokémon</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* 5. MY TEAM */}
        <SectionHeader title="My Team" action="Edit" onAction={goToTeam} />
        <TeamPreview navigation={navigation} />

        {/* 6. STATISTICS */}
        <SectionHeader title="Statistics" />
        <View style={styles.statsCard}>
          <View style={styles.statCol}>
            <Ionicons name="albums-outline" size={22} color={RED} />
            <Text style={styles.statBig}>{pokemonData.length}</Text>
            <Text style={styles.statLabel}>Total Pokémon</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCol}>
            <Ionicons name="color-palette-outline" size={22} color={RED} />
            <Text style={styles.statBig}>{types.length}</Text>
            <Text style={styles.statLabel}>Types</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCol}>
            <Ionicons name="star-outline" size={22} color={RED} />
            <Text style={styles.statBig} numberOfLines={1} adjustsFontSizeToFit>{featured.name}</Text>
            <Text style={styles.statLabel}>Featured</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

export default HomeScreen;
