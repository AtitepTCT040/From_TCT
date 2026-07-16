import { Link } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Arith() {
  const [x, setX] = useState("");
  const [y, setY] = useState("");
  const [result, setResult] = useState("0");

  return (
    <View style={styles.container}>
      <Text style={styles.appName}>Math Lab</Text>

      <View style={styles.displayCard}>
        <Text style={styles.displayLabel}>RESULT</Text>
        <Text style={styles.displayNumber}>{result}</Text>
      </View>

      <View style={styles.inputStack}>
        <TextInput 
          style={styles.input}
          keyboardType="number-pad"
          value={x}
          onChangeText={(text) => setX(text)}
          placeholder="Enter first number (X)" 
          placeholderTextColor="#9CA3AF"
        />
        <TextInput 
          style={styles.input}
          keyboardType="number-pad"
          value={y}
          onChangeText={(text) => setY(text)}
          placeholder="Enter second number (Y)" 
          placeholderTextColor="#9CA3AF"
        />
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity 
          activeOpacity={0.6}
          style={[styles.calcButton, styles.addButton]}
          onPress={() => setResult(String(Number(x) + Number(y)))}
        >
          <Text style={styles.addButtonText}>ADD</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          activeOpacity={0.6}
          style={[styles.calcButton, styles.subButton]}
          onPress={() => setResult(String(Number(x) - Number(y)))}
        >
          <Text style={styles.subButtonText}>SUB</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity 
        activeOpacity={0.6} 
        style={styles.textButton}
        onPress={() => {
          setResult("0");
          setX("");
          setY("");
        }}
      >
        <Text style={styles.textButtonLabel}>Clear fields</Text>
      </TouchableOpacity>

      {/* เปลี่ยนจากกล่องใหญ่หนา ๆ เป็นปุ่มลอยมินิมอลซ้ายบน */}
      <View style={styles.floatingNav}>
        <Link href="/" asChild>
          <TouchableOpacity activeOpacity={0.7} style={styles.iconNavButton}>
            <Text style={styles.iconNavText}>➔</Text>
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
    paddingBottom: 60,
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
    paddingVertical: 28,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  displayLabel: {
    color: "#9CA3AF",
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 1,
    marginBottom: 4,
  },
  displayNumber: {
    color: "#111827",
    fontSize: 56,
    fontWeight: "700",
  },
  inputStack: {
    width: "100%",
    gap: 12,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    height: 56,
    paddingHorizontal: 20,
    color: "#111827",
    fontSize: 16,
    fontWeight: "500",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 1,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  actionRow: {
    flexDirection: "row",
    gap: 16,
    width: "100%",
  },
  calcButton: {
    flex: 1,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  addButton: {
    backgroundColor: "#4F46E5",
  },
  subButton: {
    backgroundColor: "#F3F4F6",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  subButtonText: {
    color: "#1F2937",
    fontSize: 16,
    fontWeight: "600",
  },
  textButton: {
    paddingVertical: 8,
  },
  textButtonLabel: {
    color: "#9CA3AF",
    fontSize: 15,
    fontWeight: "500",
    textDecorationLine: "underline",
  },
  floatingNav: {
    position: "absolute",
    top: 50,
    left: 24,
  },
  iconNavButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    transform: [{ rotate: "180deg" }], // หมุนลูกศรให้ชี้กลับไปทางซ้ายสำหรับหน้าย้อนกลับ
  },
  iconNavText: {
    color: "#1F2937",
    fontSize: 18,
    fontWeight: "bold",
  },
});