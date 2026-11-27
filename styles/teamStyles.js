// styles/teamStyles.js - styles that only the Team screen uses
import { StyleSheet } from "react-native";
import { DARK, shadow } from "./theme";

const styles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  teamSlot: { width: "48%", marginBottom: 12, borderRadius: 24, padding: 12, minHeight: 205, backgroundColor: "#FFFFFF", alignItems: "center", justifyContent: "center", ...shadow },
  teamSlotEmpty: { borderWidth: 2, borderStyle: "dashed", borderColor: "#C9CDDA", backgroundColor: "#FFFFFF99" },
  slotName: { fontSize: 15, fontWeight: "800", color: DARK, marginTop: 2, marginBottom: 6 },
  slotNumber: { position: "absolute", top: 12, left: 14, fontSize: 13, fontWeight: "900", color: DARK, opacity: 0.35 },
  removeBtn: { position: "absolute", top: 8, right: 8, width: 30, height: 30, borderRadius: 15, backgroundColor: "#FFFFFFCC", alignItems: "center", justifyContent: "center", zIndex: 2 },
});

export default styles;
