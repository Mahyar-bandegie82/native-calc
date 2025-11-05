import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handlePress = (value: string) => {
    if (value === "=") {
      try {
        setResult(eval(input).toString());
      } catch {
        setResult("Error");
      }
    } else if (value === "C") {
      setInput("");
      setResult("");
    } else {
      setInput((prev) => prev + value);
    }
  };

  const buttons = [
    ["7", "8", "9", "/"],
    ["4", "5", "6", "*"],
    ["1", "2", "3", "-"],
    ["0", ".", "C", "+"],
    ["="],
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.inputText}>{input}</Text>
        <Text style={styles.resultText}>{result}</Text>
      </View>

      <View style={styles.buttonsContainer}>
        {buttons.map((row, i) => (
          <View key={i} style={styles.row}>
            {row.map((btn) => (
              <TouchableOpacity
                key={btn}
                style={styles.button}
                onPress={() => handlePress(btn)}
              >
                <Text style={styles.buttonText}>{btn}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black", // 🖤 black background
    justifyContent: "flex-end",
  },
  display: {
    padding: 20,
    alignItems: "flex-end",
  },
  inputText: {
    color: "#00aaff", // 💙 blue text
    fontSize: 36,
  },
  resultText: {
    color: "#00aaff", // 💙 blue result
    fontSize: 48,
    fontWeight: "bold",
  },
  buttonsContainer: {
    padding: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 10,
  },
  button: {
    flex: 1,
    margin: 5,
    borderWidth: 2,
    borderColor: "#00aaff", // 💙 blue border
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    height: 70,
  },
  buttonText: {
    color: "#00aaff", // 💙 blue text
    fontSize: 24,
    fontWeight: "600",
  },
});
