// styles/theme.js - colors and shared values used by every style file
import { Platform, StatusBar } from "react-native";

export const typeColors = {
  Grass: "#48B96C", Fire: "#F5793A", Water: "#4A90E2", Electric: "#F2B90F",
  Fairy: "#EE82B5", Ghost: "#7A62B5", Normal: "#8E9AAF", Dragon: "#5B6BD0",
  Psychic: "#E8588A", Fighting: "#D6573F", Bug: "#8CB82F",
};

export function getTypeColor(type) {
  return typeColors[type] || "#8E9AAF";
}

export const RED = "#E3350D";
export const DARK = "#1D2033";
export const GRAY = "#8A90A6";
export const topPad = Platform.OS === "ios" ? 58 : (StatusBar.currentHeight || 24) + 14;

export const shadow = {
  shadowColor: "#1D2033", shadowOpacity: 0.08, shadowRadius: 14,
  shadowOffset: { width: 0, height: 6 }, elevation: 4,
};
