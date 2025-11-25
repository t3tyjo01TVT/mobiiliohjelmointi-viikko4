import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import Input from "./components/Input";
import List from "./components/List";

const STORAGE_KEY = "TODO_ITEMS";

export default function App() {
  const [items, setItems] = useState<
    { id: string; title: string; done: boolean }[]
  >([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const loadItems = async () => {
      try {
        const json = await AsyncStorage.getItem(STORAGE_KEY);
        if (json) setItems(JSON.parse(json));
      } catch (e) {
        console.error(e);
      }
    };
    loadItems();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = () => {
    if (input.trim()) {
      setItems((prev) => [
        ...prev,
        { id: Date.now().toString(), title: input.trim(), done: false },
      ]);
      setInput("");
    }
  };

  const toggleDone = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo list</Text>
      <Input input={input} setInput={setInput} addItem={addItem} />
      <List items={items} toggleDone={toggleDone} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 60,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
});
