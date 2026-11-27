// screens/TeamScreen.js - build and view your team of six
import React from "react";
import { View, Text, Image, TouchableOpacity, ScrollView, Alert, StatusBar } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import common from "../styles/commonStyles";
import styles from "../styles/teamStyles";
import { getTypeColor, GRAY } from "../styles/theme";
import { getPokemonById, getTotalStats } from "../data/pokemonData";
import { useApp, MAX_TEAM } from "../context/AppContext";
import Pokeball from "../components/Pokeball";

function TeamScreen({ navigation }) {
  // Shared state from the Context: when the team changes, this screen runs again (Update phase)
  const { team: ids, removeFromTeam, clearTeam, showToast } = useApp();

  function askClear() {
    Alert.alert("Clear team?", "Remove all Pokémon from your team?", [
      { text: "Cancel", style: "cancel" },
      { text: "Clear", style: "destructive", onPress: () => { clearTeam(); showToast("Team cleared"); } },
    ]);
  }

  function handleRemove(p) {
    removeFromTeam(p.id);
    showToast(p.name + " removed from your team");
  }

  // Draws one slot (filled or empty)
  function renderSlot(index) {
    const id = ids[index];

    if (id === undefined) {
      return (
        <TouchableOpacity
          key={index}
          activeOpacity={0.8}
          style={[styles.teamSlot, styles.teamSlotEmpty]}
          onPress={() => navigation.navigate("Pick", { pickMode: true })}
        >
          <Ionicons name="add-circle-outline" size={42} color={GRAY} />
          <Text style={[styles.slotName, { color: GRAY, marginTop: 6 }]}>Add Pokémon</Text>
        </TouchableOpacity>
      );
    }

    const p = getPokemonById(id);
    const color = getTypeColor(p.type);
    return (
      <TouchableOpacity
        key={index}
        activeOpacity={0.88}
        style={styles.teamSlot}
        onPress={() => navigation.navigate("Details", { pokemon: p })}
      >
        <Text style={styles.slotNumber}>{index + 1}</Text>
        <TouchableOpacity style={styles.removeBtn} onPress={() => handleRemove(p)}>
          <Ionicons name="close" size={18} color="#1D2033" />
        </TouchableOpacity>
        <View style={[common.cardCircle, { backgroundColor: color + "26" }]}>
          <Image source={p.image} style={common.cardImage} resizeMode="contain" />
        </View>
        <Text style={[styles.slotName, { marginTop: 10 }]}>{p.name}</Text>
        <View style={[common.badge, { backgroundColor: color }]}>
          <Text style={common.badgeText}>{p.type}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  // Build the 6 slots
  const slots = [];
  for (let i = 0; i < MAX_TEAM; i++) {
    slots.push(renderSlot(i));
  }

  // Team summary
  const members = ids.map((id) => getPokemonById(id));
  let power = 0;
  const teamTypes = [];
  for (let i = 0; i < members.length; i++) {
    power += getTotalStats(members[i]);
    if (teamTypes.indexOf(members[i].type) === -1) {
      teamTypes.push(members[i].type);
    }
  }

  return (
    <View style={common.screen}>
      <StatusBar barStyle="light-content" />
      <View style={common.hero}>
        <Pokeball size={200} style={common.watermark} />
        <View style={common.listHeaderRow}>
          <View>
            <Text style={common.listTitle}>My Team</Text>
            <Text style={common.listCount}>
              {ids.length} / {MAX_TEAM} Pokémon{ids.length === MAX_TEAM ? " · Team complete!" : ""}
            </Text>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={common.content} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>{slots}</View>

        <View style={common.card2}>
          <Text style={common.cardTitle}>Team Summary</Text>
          <View style={common.statRow}>
            <Text style={[common.statName, { width: 110 }]}>Total power</Text>
            <Text style={common.statValue}>{power}</Text>
          </View>
          <View style={common.statRow}>
            <Text style={[common.statName, { width: 110 }]}>Types</Text>
            <View style={[common.abilityRow, { flex: 1 }]}>
              {teamTypes.length === 0 ? (
                <Text style={common.infoLabel}>No Pokémon yet</Text>
              ) : (
                teamTypes.map((t) => (
                  <View key={t} style={[common.badge, { backgroundColor: getTypeColor(t), marginRight: 6, marginBottom: 4 }]}>
                    <Text style={common.badgeText}>{t}</Text>
                  </View>
                ))
              )}
            </View>
          </View>
        </View>

        {ids.length > 0 && (
          <TouchableOpacity style={[common.teamButton, { backgroundColor: "#1D2033", marginTop: 16 }]} onPress={askClear}>
            <Ionicons name="trash-outline" size={20} color="#FFFFFF" />
            <Text style={common.teamButtonText}>Clear Team</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

export default TeamScreen;
