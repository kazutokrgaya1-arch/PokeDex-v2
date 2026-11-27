// screens/PokemonListScreen.js - searchable, filterable grid of Pokémon
import React, { useState, useEffect, useRef } from "react";
import { View, Text, Image, TouchableOpacity, FlatList, TextInput, ScrollView, StatusBar } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import common from "../styles/commonStyles";
import styles from "../styles/listStyles";
import { getTypeColor, GRAY, RED } from "../styles/theme";
import { pokemonData, getAllTypes } from "../data/pokemonData";
import Pokeball from "../components/Pokeball";
import { useApp } from "../context/AppContext";

function PokemonListScreen({ navigation, route }) {
  // Values sent from the Home or Team screen (all optional)
  const params = route.params || {};

  // STATE: things this screen remembers
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState(params.type || "All");
  const [results, setResults] = useState(pokemonData);

  // Shared state from the Context
  const { addToTeam, favorites, showToast } = useApp();
  const searchRef = useRef(null);

  // The Pokédex tab is never destroyed, so new requests from the Home screen arrive
  // as changed params. Dependency arrays let us react to them (Update phase).
  useEffect(() => {
    if (params.type) setSelectedType(params.type);
  }, [params.type, params.ts]);

  useEffect(() => {
    if (params.focus && searchRef.current) searchRef.current.focus();
  }, [params.focus]);

  // useEffect WITH A DEPENDENCY ARRAY [query, selectedType, favorites]
  // It runs on the first render, and again ONLY when the search text,
  // the selected type or your favorites change (Update phase).
  useEffect(() => {
    console.log("[Updated] Filtering with:", query, "|", selectedType);
    const text = query.trim().toLowerCase();
    const found = [];
    for (let i = 0; i < pokemonData.length; i++) {
      const p = pokemonData[i];
      const matchesType = selectedType === "All" || (selectedType === "Favorites" ? favorites.indexOf(p.id) !== -1 : p.type === selectedType);
      const matchesText = text === "" || p.name.toLowerCase().indexOf(text) !== -1 || String(p.id).indexOf(text) !== -1;
      if (matchesType && matchesText) {
        found.push(p);
      }
    }
    setResults(found);
  }, [query, selectedType, favorites]);

  // Normal mode: open the details. Pick mode: add the Pokémon to the team.
  function openPokemon(item) {
    if (params.pickMode) {
      const result = addToTeam(item.id);
      if (result === "full") {
        showToast("Your team is full (6/6)");
      } else if (result === "exists") {
        showToast(item.name + " is already in your team");
      } else {
        showToast(item.name + " added to your team");
        navigation.goBack();
      }
    } else {
      navigation.navigate("Details", { pokemon: item });
    }
  }

  // Draws ONE card. FlatList calls this for every Pokémon.
  function renderPokemon({ item }) {
    const color = getTypeColor(item.type);
    return (
      <TouchableOpacity style={styles.card} activeOpacity={0.88} onPress={() => openPokemon(item)}>
        <Text style={styles.cardNumber}>#{String(item.id).padStart(3, "0")}</Text>
        {favorites.indexOf(item.id) !== -1 && <Ionicons name="heart" size={18} color={RED} style={styles.cardHeart} />}
        <View style={[common.cardCircle, { backgroundColor: color + "26" }]}>
          <Image source={item.image} style={common.cardImage} resizeMode="contain" />
        </View>
        <Text style={styles.cardName}>{item.name}</Text>
        <View style={[common.badge, { backgroundColor: color }]}>
          <Text style={common.badgeText}>{item.type}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  // Shown when nothing matches the search
  function renderEmpty() {
    return (
      <View style={styles.emptyBox}>
        <Ionicons name="search-outline" size={48} color={GRAY} />
        <Text style={styles.emptyTitle}>{selectedType === "Favorites" ? "No favorites yet" : "No Pokémon found"}</Text>
        <Text style={styles.emptyText}>{selectedType === "Favorites" ? "Tap the heart on a Pokémon to save it here." : "Try another name, number or type."}</Text>
      </View>
    );
  }

  const filters = ["All", "Favorites"].concat(getAllTypes());

  return (
    <View style={common.screen}>
      <StatusBar barStyle="light-content" />

      {/* Header with back button + search */}
      <View style={common.hero}>
        <Pokeball size={200} style={common.watermark} />
        <View style={common.listHeaderRow}>
          {/* The back arrow only shows when this screen is opened on top (pick mode) */}
          {params.pickMode && (
            <TouchableOpacity style={common.backButton} onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          )}
          <View>
            <Text style={common.listTitle}>{params.pickMode ? "Choose a Pokémon" : "All Pokémon"}</Text>
            <Text style={common.listCount}>{results.length} found</Text>
          </View>
        </View>

        <View style={common.searchPill}>
          <Ionicons name="search" size={20} color={GRAY} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or number"
            placeholderTextColor={GRAY}
            value={query}
            onChangeText={setQuery}
            ref={searchRef}
            autoCorrect={false}
            returnKeyType="search"
          />
          {query !== "" && (
            <TouchableOpacity onPress={() => setQuery("")}>
              <Ionicons name="close-circle" size={20} color={GRAY} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Type filter chips */}
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
          {filters.map((type) => {
            const active = selectedType === type;
            const bg = type === "All" ? "#1D2033" : type === "Favorites" ? RED : getTypeColor(type);
            return (
              <TouchableOpacity
                key={type}
                style={[styles.chip, active && { backgroundColor: bg }]}
                onPress={() => setSelectedType(type)}
                activeOpacity={0.85}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{type}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={results}
        renderItem={renderPokemon}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        contentContainerStyle={styles.listPadding}
        ListEmptyComponent={renderEmpty}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

export default PokemonListScreen;
