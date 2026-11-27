// styles/listStyles.js - styles that only the Pokémon List screen uses
import { StyleSheet } from "react-native";
import { DARK, GRAY, shadow } from "./theme";

const styles = StyleSheet.create({
  searchInput: { flex: 1, marginLeft: 10, fontSize: 15, color: DARK, height: 52 },
  chip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 20, marginRight: 8, backgroundColor: "#FFFFFF", ...shadow },
  chipText: { fontSize: 13, fontWeight: "800", color: DARK },
  chipTextActive: { color: "#FFFFFF" },
  chipsRow: { paddingHorizontal: 16, paddingVertical: 16 },
  listPadding: { paddingHorizontal: 10, paddingBottom: 40 },
  card: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 24, margin: 6, padding: 14, alignItems: "center", minHeight: 210, ...shadow },
  cardNumber: { fontSize: 13, fontWeight: "800", color: DARK, opacity: 0.35 },
  cardName: { fontSize: 16, fontWeight: "800", color: DARK, marginTop: 10, marginBottom: 6, textAlign: "center" },
  emptyBox: { alignItems: "center", marginTop: 60 },
  emptyTitle: { fontSize: 18, fontWeight: "800", color: DARK, marginTop: 10 },
  emptyText: { fontSize: 14, color: GRAY, marginTop: 4 },
  cardHeart: { position: "absolute", top: 12, right: 12 },
});

export default styles;
