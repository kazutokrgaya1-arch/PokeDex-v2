// components/TeamButton.js - "Add to My Team" / "Remove from Team" button
import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import common from "../styles/commonStyles";
import { useApp, MAX_TEAM } from "../context/AppContext";

function TeamButton({ pokemon }) {
  // Shared state from the Context: when the team changes, this button redraws
  const { team, isInTeam, addToTeam, removeFromTeam, showToast } = useApp();
  const inTeam = isInTeam(pokemon.id);

  function handlePress() {
    if (inTeam) {
      removeFromTeam(pokemon.id);
      showToast(pokemon.name + " removed from your team");
    } else if (addToTeam(pokemon.id) === "full") {
      showToast("Your team is full (" + MAX_TEAM + "/" + MAX_TEAM + ")");
    } else {
      showToast(pokemon.name + " added to your team");
    }
  }

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={handlePress}
      style={[common.teamButton, { backgroundColor: inTeam ? "#1D2033" : "#E3350D" }]}
    >
      <Ionicons name={inTeam ? "checkmark-circle" : "add-circle"} size={22} color="#FFFFFF" />
      <Text style={common.teamButtonText}>
        {inTeam ? "In My Team (tap to remove)" : "Add to My Team  " + team.length + "/" + MAX_TEAM}
      </Text>
    </TouchableOpacity>
  );
}

export default TeamButton;
