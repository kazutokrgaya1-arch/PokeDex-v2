// styles/commonStyles.js - styles shared by several screens (header, cards, buttons...)
import { StyleSheet } from "react-native";
import { RED, DARK, GRAY, shadow, topPad } from "./theme";

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F4F5F9" },
  content: { padding: 20, paddingBottom: 40 },
  hero: { backgroundColor: RED, paddingTop: topPad, paddingBottom: 26, paddingHorizontal: 22, borderBottomLeftRadius: 34, borderBottomRightRadius: 34, overflow: "hidden" },
  watermark: { position: "absolute", right: -50, top: -40 },
  searchPill: { backgroundColor: "#FFFFFF", borderRadius: 18, paddingHorizontal: 16, height: 54, marginTop: 20, flexDirection: "row", alignItems: "center", ...shadow },
  listHeaderRow: { flexDirection: "row", alignItems: "center" },
  backButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: "#FFFFFF33", alignItems: "center", justifyContent: "center", marginRight: 12 },
  listTitle: { fontSize: 26, fontWeight: "900", color: "#FFFFFF" },
  listCount: { fontSize: 13, color: "#FFD9D1", fontWeight: "600" },
  cardImage: { width: 88, height: 88 },
  badge: { alignSelf: "flex-start", paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  badgeText: { color: "#FFFFFF", fontSize: 11, fontWeight: "800" },
  infoLabel: { fontSize: 12, color: GRAY, fontWeight: "700" },
  card2: { backgroundColor: "#FFFFFF", borderRadius: 22, padding: 18, marginTop: 14, ...shadow },
  cardTitle: { fontSize: 17, fontWeight: "800", color: DARK, marginBottom: 12 },
  description: { fontSize: 15, color: "#4A4F63", lineHeight: 23 },
  abilityRow: { flexDirection: "row", flexWrap: "wrap" },
  statRow: { flexDirection: "row", alignItems: "center", marginVertical: 8 },
  statName: { width: 68, fontSize: 14, fontWeight: "700", color: GRAY },
  statValue: { width: 38, fontSize: 14, fontWeight: "900", color: DARK },
  teamButton: { height: 52, borderRadius: 16, flexDirection: "row", alignItems: "center", justifyContent: "center" },
  teamButtonText: { color: "#FFFFFF", fontSize: 15, fontWeight: "800", marginLeft: 8 },
  cardCircle: { width: 104, height: 104, borderRadius: 52, alignItems: "center", justifyContent: "center", marginTop: 2 },
});

export default styles;
