// components/EvolutionChart.js - shows the evolution line of a Pokémon
import React, { useEffect } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import common from "../styles/commonStyles";
import styles from "../styles/componentStyles";
import { getTypeColor, GRAY } from "../styles/theme";
import { getEvolutionChain, getPokemonById } from "../data/pokemonData";

function EvolutionChart({ pokemon, color, onSelect }) {
  // LIFECYCLE: watch your terminal while switching tabs on the Details screen.
  // Mounted   -> the chart is created when the Evolution tab opens.
  // Unmounted -> the chart is erased when you leave the tab (the cleanup function).
  useEffect(() => {
    console.log("[Mounted] EvolutionChart appeared for", pokemon.name);
    return () => {
      console.log("[Unmounted] EvolutionChart was removed");
    };
  }, []);

  const chain = getEvolutionChain(pokemon.id);

  return (
    <View style={common.card2}>
      <Text style={common.cardTitle}>Evolution Chart</Text>

      {chain === null ? (
        <Text style={common.description}>{pokemon.name} does not evolve.</Text>
      ) : (
        <View style={styles.evoRow}>
          {chain.map((stage, stageIndex) => (
            <React.Fragment key={stageIndex}>
              {stageIndex > 0 && <Ionicons name="chevron-forward" size={18} color={GRAY} />}
              <View style={styles.evoStage}>
                {stage.map((member) => {
                  const p = getPokemonById(member.id);
                  const isCurrent = member.id === pokemon.id;
                  return (
                    <TouchableOpacity
                      key={member.id}
                      activeOpacity={0.85}
                      style={[styles.evoCell, isCurrent && { backgroundColor: color + "26" }]}
                      onPress={() => { if (!isCurrent) onSelect(p); }}
                    >
                      {member.how ? <Text style={[styles.evoHow, { color: getTypeColor(p.type) }]}>{member.how}</Text> : null}
                      <Image source={p.image} style={styles.evoImage} resizeMode="contain" />
                      <Text style={styles.evoName}>{p.name}</Text>
                      <Text style={styles.evoNumber}>#{String(p.id).padStart(3, "0")}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </React.Fragment>
          ))}
        </View>
      )}
    </View>
  );
}

export default EvolutionChart;
