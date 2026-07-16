import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>COUNTER_</Text>

      <View style={styles.displayContainer}>
        <Text style={styles.display}>{count}</Text>
      </View>
      
      <View style={styles.row}>
        <TouchableOpacity 
          activeOpacity={0.7} 
          style={styles.button}
          onPress={() => setCount(count - 1)}
        >
          <Text style={styles.buttonLabel}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          activeOpacity={0.7}
          style={styles.button}
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.buttonLabel}>+</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        activeOpacity={0.7}
        style={styles.resetButton} 
        onPress={() => setCount(0)}
      >
        <Text style={styles.resetButtonLabel}>Reset</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0d0e12", 
    padding: 24,
  },
  title: {
    color: "#6b7280",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 4,
    marginBottom: 40,
  },
  displayContainer: {
    backgroundColor: "#161820",
    width: "80%",
    aspectRatio: 1, 
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#222533",
    marginBottom: 40,
    // ใส่เงาเรืองแสงเบาๆ
    shadowColor: "#00ffaa",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 5,
  },
  display: {
    color: "#00ffaa", 
    fontSize: 72, 
    fontWeight: "800",
    fontVariant: ["tabular-nums"], 
  }, 
  row: {
    flexDirection: "row", 
    justifyContent: "center",
    gap: 16, 
    width: "100%",
    marginBottom: 24,
  },
  button: {
    backgroundColor: "#ffffff", 
    flex: 1, 
    maxWidth: 140,
    height: 64,
    borderRadius: 20, 
    alignItems: "center",
    justifyContent: "center",
  },
  buttonLabel: {
    color: "#0d0e12",
    fontWeight: "600",
    fontSize: 28,
  },
  resetButton: {
    borderWidth: 1.5,
    borderColor: "#ff4757", 
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 16,
    marginTop: 8,
  },
  resetButtonLabel: {
    color: "#ff4757",
    fontWeight: "600",
    fontSize: 16,
    letterSpacing: 1,
  },
});