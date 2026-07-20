import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.appName}>Counter Panel</Text>
        <Text style={styles.appSub}>Fluid Dynamic Tracker</Text>
      </View>

      <View style={styles.bentoDisplay}>
        <Text style={styles.displayNumber}>{count}</Text>
      </View>

      <View style={styles.controlGrid}>
        <View style={styles.flexItem}>
          <TouchableOpacity 
            activeOpacity={0.7} 
            style={[styles.actionButton, styles.minusButton]}
            onPress={() => setCount(count - 1)}
          >
            <Text style={styles.minusText}>−</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.flexItem}>
          <TouchableOpacity 
            activeOpacity={0.7} 
            style={[styles.actionButton, styles.plusButton]}
            onPress={() => setCount(count + 1)}
          >
            <Text style={styles.plusText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity 
        activeOpacity={0.6} 
        style={styles.resetButton}
        onPress={() => setCount(0)}
      >
        <Text style={styles.resetButtonLabel}>Reset to baseline</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 24,
    justifyContent: "center",
    gap: 24,
  },
  header: {
    alignItems: "center",
    marginBottom: 8,
  },
  appName: {
    color: "#0F172A",
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  appSub: {
    color: "#64748B",
    fontSize: 14,
    fontWeight: "500",
    marginTop: 4,
  },
  bentoDisplay: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    aspectRatio: 1.25,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#F1F5F9",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.04,
    shadowRadius: 24,
    elevation: 4,
  },
  displayNumber: {
    color: "#0F172A",
    fontSize: 104,
    fontWeight: "800",
    letterSpacing: -2,
  },
  controlGrid: {
    flexDirection: "row",
    width: "100%",
  },
  flexItem: {
    flex: 1,
    paddingHorizontal: 8,
  },
  actionButton: {
    height: 72,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 3,
  },
  minusButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  plusButton: {
    backgroundColor: "#4F46E5",
  },
  minusText: {
    color: "#334155",
    fontSize: 32,
    fontWeight: "600",
  },
  plusText: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "600",
  },
  resetButton: {
    alignSelf: "center",
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  resetButtonLabel: {
    color: "#94A3B8",
    fontSize: 15,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});