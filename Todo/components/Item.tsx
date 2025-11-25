import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

type Task = {
  id: string;
  title: string;
  done: boolean;
};

type Props = {
  item: Task;
  toggleDone: (id: string) => void;
};

export default function Item({ item, toggleDone }: Props) {
  return (
    <View style={styles.item}>
      <Pressable onPress={() => toggleDone(item.id)}>
        <Text style={item.done ? styles.doneText : styles.itemText}>
          {item.title}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    marginBottom: 8,
    backgroundColor: "#81f0ffff",
    borderRadius: 10,
    padding: 6,
  },
  itemText: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 6,
    marginHorizontal: 6,
    textAlign: "left",
  },
  doneText: {
    fontSize: 18,
    fontWeight: "normal",
    marginVertical: 6,
    marginHorizontal: 6,
    textAlign: "left",
    textDecorationLine: "line-through",
    color: "#555",
  },
});
