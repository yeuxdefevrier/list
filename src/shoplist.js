import React, { useState } from "react";
import ShoppingForm from "./ShoppingForm";
import ItemList from "./ItemList";

const ShoppingList = () => {
  const [items, setItems] = useState([]);

  const addItem = (text) => {
    const newItem = {
      id: crypto.randomUUID(),
      text: text,
    };

    setItems([...items, newItem]);
  };

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div>
      <ShoppingForm onAddItem={addItem} />

      {}
      <ItemList items={items} onRemoveItem={removeItem} />
    </div>
  );
};

export default ShoppingList;
