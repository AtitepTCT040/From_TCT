import { Link } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.appName}>Minimal Counter</Text>

      <View style={styles.displayCard}>
        <Text style={styles.displayNumber}>{count}</Text>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity 
          activeOpacity={0.6} 
          style={[styles.circleButton, styles.minusButton]}
          onPress={() => setCount(count - 1)}
        >
          <Text style={styles.minusButtonText}>−</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          activeOpacity={0.6} 
          style={[styles.circleButton, styles.plusButton]}
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.plusButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        activeOpacity={0.6} 
        style={styles.textButton}
        onPress={() => setCount(0)}
      >
        <Text style={styles.textButtonLabel}>Reset to zero</Text>
      </TouchableOpacity>

      <View style={styles.bottomNavContainer}>
        <Link href="/arith" asChild>
          <TouchableOpacity activeOpacity={0.7} style={styles.navLinkCard}>
            <Text style={styles.navLinkTitle}>Open Math Lab</Text>
            <Text style={styles.navLinkIcon}>➔</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/form" asChild>
          <TouchableOpacity activeOpacity={0.7} style={styles.navLinkCard}>
            <Text style={styles.navLinkTitle}>Open Member Form</Text>
            <Text style={styles.navLinkIcon}>➔</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 28,
    paddingTop: 100,
    paddingBottom: 40,
  },
  appName: {
    color: "#1F2937",
    fontSize: 20,
    fontWeight: "600",
    letterSpacing: -0.5,
  },
  displayCard: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    aspectRatio: 1.2,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  displayNumber: {
    color: "#111827",
    fontSize: 96,
    fontWeight: "700",
  },
  actionRow: {
    flexDirection: "row",
    gap: 24,
    justifyContent: "center",
    width: "100%",
  },
  circleButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  minusButton: {
    backgroundColor: "#F3F4F6",
  },
  plusButton: {
    backgroundColor: "#4F46E5",
  },
  minusButtonText: {
    color: "#1F2937",
    fontSize: 32,
    fontWeight: "600",
  },
  plusButtonText: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "600",
  },
  textButton: {
    paddingVertical: 12,
  },
  textButtonLabel: {
    color: "#9CA3AF",
    fontSize: 15,
    fontWeight: "500",
    textDecorationLine: "underline",
  },
  bottomNavContainer: {
    width: "100%",
    gap: 12,
    marginTop: 10,
  },
  navLinkCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#F3F4F6",
  },
  navLinkTitle: {
    color: "#1F2937",
    fontSize: 16,
    fontWeight: "600",
  },
  navLinkIcon: {
    color: "#4F46E5",
    fontSize: 16,
    fontWeight: "bold",
  },
});