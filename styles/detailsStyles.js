// styles/detailsStyles.js - styles that only the Details screen uses
import { StyleSheet } from "react-native";
import { RED, DARK, GRAY, shadow, topPad } from "./theme";

const styles = StyleSheet.create({
  detailsHero: { paddingTop: topPad, paddingBottom: 70, alignItems: "center", overflow: "hidden" },
  detailsBack: { position: "absolute", left: 20, top: topPad - 6 },
  detailsHeart: { position: "absolute", right: 20, top: topPad - 6, marginRight: 0 },
  detailsNumber: { color: "#FFFFFFCC", fontSize: 16, fontWeight: "800", marginTop: 4 },
  detailsImage: { width: 250, height: 250, marginTop: 10 },
  detailsName: { color: "#FFFFFF", fontSize: 32, fontWeight: "900", marginTop: 4 },
  detailsBadge: { backgroundColor: "#FFFFFF33", paddingHorizontal: 18, paddingVertical: 6, borderRadius: 20, marginTop: 8 },
  sheet: { backgroundColor: "#F4F5F9", borderTopLeftRadius: 32, borderTopRightRadius: 32, marginTop: -36, padding: 20, paddingBottom: 40 },
  infoRow: { flexDirection: "row" },
  infoBox: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 18, padding: 14, marginHorizontal: 4, alignItems: "center", ...shadow },
  infoValue: { fontSize: 14, color: DARK, fontWeight: "800", marginTop: 4, textAlign: "center" },
  ability: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 16, marginRight: 8, marginBottom: 4 },
  abilityText: { fontSize: 13, fontWeight: "800" },
  barBackground: { flex: 1, height: 10, backgroundColor: "#ECEEF4", borderRadius: 5, overflow: "hidden" },
  barFill: { height: 10, borderRadius: 5 },
  totalRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 10, paddingTop: 12, borderTopWidth: 1, borderTopColor: "#ECEEF4" },
  navRow: { flexDirection: "row", marginTop: 18 },
  navButton: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 18, padding: 14, marginHorizontal: 4, flexDirection: "row", alignItems: "center", ...shadow },
  navSmall: { fontSize: 11, color: GRAY, fontWeight: "700" },
  navName: { fontSize: 14, color: DARK, fontWeight: "800" },
  tabBar: { flexDirection: "row", backgroundColor: "#FFFFFF", borderRadius: 18, padding: 5, marginTop: 16, ...shadow },
  tabItem: { flex: 1, paddingVertical: 11, borderRadius: 14, alignItems: "center" },
  tabText: { fontSize: 14, fontWeight: "800", color: GRAY },
  tabTextActive: { color: "#FFFFFF" },
  statusRow: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  statusDot: { width: 8, height: 8, borderRadius: 4, marginRight: 8 },
  statusText: { flex: 1, fontSize: 12, fontWeight: "700", color: GRAY },
  retryText: { fontSize: 13, fontWeight: "800", color: RED },
});

export default styles;
