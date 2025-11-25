import React from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";

type Props = {
  input: string;
  setInput: (text: string) => void;
  addItem: () => void;
};

export default function Input({ input, setInput, addItem }: Props) {
  return (
    <View style={styles.inputRow}>
      <TextInput
        style={styles.input}
        value={input}
        onChangeText={setInput}
        placeholder="Enter Task"
      />
      <Button title="Save" onPress={addItem} />
    </View>
  );
}

const styles = StyleSheet.create({
  inputRow: { flexDirection: "row", marginBottom: 16 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 8,
    marginRight: 8,
  },
});
