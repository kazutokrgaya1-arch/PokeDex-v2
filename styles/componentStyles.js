// styles/componentStyles.js - styles for the small components (evolution chart, team preview)
import { StyleSheet } from "react-native";
import { DARK, GRAY, shadow } from "./theme";

const styles = StyleSheet.create({
  previewRow: { flexDirection: "row", justifyContent: "space-between" },
  previewSlot: { width: 48, height: 48, borderRadius: 24, backgroundColor: "#ECEEF4", alignItems: "center", justifyContent: "center", overflow: "hidden" },
  previewImage: { width: 40, height: 40 },
  evoRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  evoStage: { alignItems: "center" },
  evoCell: { width: 80, alignItems: "center", marginVertical: 4, padding: 6, borderRadius: 16 },
  evoImage: { width: 60, height: 60 },
  evoName: { fontSize: 12, fontWeight: "800", color: DARK, marginTop: 2 },
  evoNumber: { fontSize: 10, fontWeight: "700", color: GRAY },
  evoHow: { fontSize: 10, fontWeight: "800", marginBottom: 2, textAlign: "center" },
  toastWrap: { position: "absolute", left: 20, right: 20, bottom: 96, alignItems: "center" },
  toast: { flexDirection: "row", alignItems: "center", backgroundColor: DARK, paddingHorizontal: 18, paddingVertical: 12, borderRadius: 24, ...shadow },
  toastText: { color: "#FFFFFF", fontSize: 14, fontWeight: "700", marginLeft: 8, flexShrink: 1 },
});

export default styles;
