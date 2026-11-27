// styles/homeStyles.js - styles that only the Home screen uses
import { StyleSheet } from "react-native";
import { RED, DARK, GRAY, shadow } from "./theme";

const styles = StyleSheet.create({
  sectionRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 26, marginBottom: 12 },
  sectionTitle: { fontSize: 19, fontWeight: "800", color: DARK },
  logo: { fontSize: 34, fontWeight: "900", color: "#FFFFFF", letterSpacing: 0.5, marginLeft: 10 },
  subtitle: { fontSize: 14, color: "#FFD9D1", marginTop: 4, fontWeight: "700", letterSpacing: 0.3 },
  welcome: { fontSize: 15, color: "#FFFFFF", marginTop: 14, lineHeight: 22, fontWeight: "500" },
  searchText: { flex: 1, marginLeft: 10, fontSize: 15, color: GRAY },
  dayCard: { borderRadius: 28, padding: 22, overflow: "hidden", minHeight: 190, ...shadow },
  dayLabel: { color: "#FFFFFFCC", fontSize: 12, fontWeight: "800", letterSpacing: 1 },
  dayName: { color: "#FFFFFF", fontSize: 28, fontWeight: "900", marginTop: 4 },
  dayNumber: { color: "#FFFFFFCC", fontSize: 14, fontWeight: "700", marginBottom: 10 },
  dayButton: { marginTop: 14, backgroundColor: "#FFFFFF", alignSelf: "flex-start", flexDirection: "row", alignItems: "center", paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20 },
  dayButtonText: { fontWeight: "800", fontSize: 13, marginRight: 2 },
  statLabel: { fontSize: 12, color: GRAY, marginTop: 2, fontWeight: "600" },
  actionText: { fontSize: 14, fontWeight: "800", color: RED },
  dayRow: { flexDirection: "row", alignItems: "center" },
  dayTextCol: { flex: 1 },
  dayImg: { width: 140, height: 140 },
  typeGrid: { flexDirection: "row", flexWrap: "wrap", marginHorizontal: -4 },
  typeCell: { width: "33.333%", padding: 4 },
  typeTile: { borderRadius: 16, paddingVertical: 12, paddingHorizontal: 12 },
  typeTileName: { color: DARK, fontSize: 14, fontWeight: "800" },
  typeTileCount: { color: GRAY, fontSize: 11, fontWeight: "600", marginTop: 3 },
  statsCard: { flexDirection: "row", backgroundColor: "#FFFFFF", borderRadius: 24, paddingVertical: 16, marginTop: -52, ...shadow },
  statCol: { flex: 1, alignItems: "center", paddingHorizontal: 4 },
  statBig: { fontSize: 18, fontWeight: "900", color: DARK, marginTop: 8 },
  statDivider: { width: 1, backgroundColor: "#ECEEF4", marginVertical: 4 },
  heroHome: { paddingBottom: 64 },
  logoRow: { flexDirection: "row", alignItems: "center" },
  statIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: "#E3350D14", alignItems: "center", justifyContent: "center" },
  exploreButton: { backgroundColor: RED, borderRadius: 22, padding: 16, marginTop: 18, flexDirection: "row", alignItems: "center", shadowColor: RED, shadowOpacity: 0.35, shadowRadius: 14, shadowOffset: { width: 0, height: 8 }, elevation: 7 },
  exploreIcon: { width: 46, height: 46, borderRadius: 15, backgroundColor: "#FFFFFF33", alignItems: "center", justifyContent: "center", marginRight: 14 },
  exploreTitle: { color: "#FFFFFF", fontSize: 17, fontWeight: "800" },
  exploreSub: { color: "#FFD9D1", fontSize: 12, fontWeight: "600", marginTop: 2 },
  typeTop: { flexDirection: "row", alignItems: "center" },
  typeDot: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
});

export default styles;
