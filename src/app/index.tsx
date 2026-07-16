import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const [count, setCount] = useState(0);
  return (
    <View style={styles.container}>
      <Text style={styles.display}>Count: {count}</Text>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={() => setCount(count + 1)}
      >
        <Text style={styles.button_label}> + </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => setCount(count - 1)}
      >
        <Text style={styles.button_label}> - </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, styles.resetButton]} 
        onPress={() => setCount(0)}
      >
        <Text style={styles.button_label}>Reset</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    backgroundColor: "#d0d0d0", 
    padding: 10,
  },
  display: {
    backgroundColor: "#03c672",
    color: "white",
    fontSize: 32,
    padding: 20,
    marginBottom: 20, 
    minWidth: 160, 
    textAlign: "center",
  }, 
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    margin: 10,
    width: 120, 
  },
  resetButton: {
    backgroundColor: '#FF3B30', 
    marginTop: 20, 
  },
  button_label: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 24, 
    textAlign: 'center',
  },
});