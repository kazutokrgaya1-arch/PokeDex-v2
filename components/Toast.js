// components/Toast.js - small message that appears at the bottom (UI feedback)
import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "../styles/componentStyles";
import { useApp } from "../context/AppContext";

function Toast() {
  const { toast } = useApp();

  // Conditional rendering: nothing is drawn when there is no message
  if (toast === null) return null;

  return (
    <View style={styles.toastWrap} pointerEvents="none">
      <View style={styles.toast}>
        <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" />
        <Text style={styles.toastText}>{toast.text}</Text>
      </View>
    </View>
  );
}

export default Toast;