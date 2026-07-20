import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Arith() {
  const [x, setX] = useState("");
  const [y, setY] = useState("");
  const [result, setResult] = useState("0");

  const calculate = (op: string) => {
    const numX = Number(x);
    const numY = Number(y);
    if (op === "+") setResult(String(numX + numY));
    if (op === "-") setResult(String(numX - numY));
    if (op === "*") setResult(String(numX * numY));
    if (op === "/") setResult(numY !== 0 ? String(numX / numY) : "Error");
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.appName}>Math Lab</Text>
        <Text style={styles.appSub}>Core Arithmetic Engine</Text>
      </View>

      <View style={styles.bentoDisplay}>
        <Text style={styles.displayLabel}>COMPUTED RESULT</Text>
        <Text style={styles.displayNumber}>{result}</Text>
      </View>

      <View style={styles.inputStack}>
        <TextInput 
          style={styles.input}
          keyboardType="number-pad"
          value={x}
          onChangeText={(text) => setX(text)}
          placeholder="Value for X" 
          placeholderTextColor="#94A3B8"
        />
        <TextInput 
          style={styles.input}
          keyboardType="number-pad"
          value={y}
          onChangeText={(text) => setY(text)}
          placeholder="Value for Y" 
          placeholderTextColor="#94A3B8"
        />
      </View>

      <View style={styles.gridStack}>
        <View style={styles.gridRow}>
          <View style={styles.flexItem}>
            <TouchableOpacity activeOpacity={0.7} style={styles.calcButton} onPress={() => calculate("+")}>
              <Text style={styles.calcText}>ADD</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.flexItem}>
            <TouchableOpacity activeOpacity={0.7} style={styles.calcButton} onPress={() => calculate("-")}>
              <Text style={styles.calcText}>SUB</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.gridRow}>
          <View style={styles.flexItem}>
            <TouchableOpacity activeOpacity={0.7} style={styles.calcButton} onPress={() => calculate("*")}>
              <Text style={styles.calcText}>MUL</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.flexItem}>
            <TouchableOpacity activeOpacity={0.7} style={styles.calcButton} onPress={() => calculate("/")}>
              <Text style={styles.calcText}>DIV</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <TouchableOpacity 
        activeOpacity={0.6} 
        style={styles.clearButton}
        onPress={() => {
          setResult("0");
          setX("");
          setY("");
        }}
      >
        <Text style={styles.clearButtonLabel}>Clear Matrix & Reset</Text>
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
    gap: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 4,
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
    paddingVertical: 24,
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
  displayLabel: {
    color: "#94A3B8",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  displayNumber: {
    color: "#4F46E5",
    fontSize: 56,
    fontWeight: "800",
    letterSpacing: -1,
  },
  inputStack: {
    width: "100%",
    gap: 12,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    height: 56,
    paddingHorizontal: 20,
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "600",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  gridStack: {
    width: "100%",
    gap: 12,
  },
  gridRow: {
    flexDirection: "row",
  },
  flexItem: {
    flex: 1,
    paddingHorizontal: 6,
  },
  calcButton: {
    height: 56,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  calcText: {
    color: "#334155",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  clearButton: {
    alignSelf: "center",
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  clearButtonLabel: {
    color: "#EF4444",
    fontSize: 15,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});