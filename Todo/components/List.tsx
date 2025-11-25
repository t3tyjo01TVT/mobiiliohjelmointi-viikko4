import React from "react";
import { FlatList } from "react-native";
import Item from "./Item";

type Task = {
  id: string;
  title: string;
  done: boolean;
};

type Props = {
  items: Task[];
  toggleDone: (id: string) => void;
};

export default function List({ items, toggleDone }: Props) {
  return (
    <FlatList
      data={items}
      renderItem={({ item }) => <Item item={item} toggleDone={toggleDone} />}
      keyExtractor={(item) => item.id}
    />
  );
}
