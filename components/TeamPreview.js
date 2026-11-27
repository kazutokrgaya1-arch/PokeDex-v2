// components/TeamPreview.js - small team card shown on the Home screen
import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import common from "../styles/commonStyles";
import styles from "../styles/componentStyles";
import { GRAY, getTypeColor } from "../styles/theme";
import { useApp, MAX_TEAM } from "../context/AppContext";
import { getPokemonById } from "../data/pokemonData";

function TeamPreview({ navigation }) {
  const { team: ids } = useApp();

  // Build 6 slots: a Pokémon or null (empty)
  const slots = [];
  for (let i = 0; i < MAX_TEAM; i++) {
    slots.push(ids[i] === undefined ? null : getPokemonById(ids[i]));
  }

  return (
    <TouchableOpacity style={common.card2} activeOpacity={0.9} onPress={() => navigation.navigate("Team")}>
      <View style={styles.previewRow}>
        {slots.map((p, index) => (
          <View key={index} style={[styles.previewSlot, p && { backgroundColor: getTypeColor(p.type) + "33" }]}>
            {p ? (
              <Image source={p.image} style={styles.previewImage} resizeMode="contain" />
            ) : (
              <Ionicons name="add" size={20} color={GRAY} />
            )}
          </View>
        ))}
      </View>
      <Text style={[common.description, { marginTop: 12 }]}>
        {ids.length === 0
          ? "Build your dream team of 6 Pokémon."
          : ids.length + " of " + MAX_TEAM + " Pokémon chosen. Tap to edit your team."}
      </Text>
    </TouchableOpacity>
  );
}

export default TeamPreview;
