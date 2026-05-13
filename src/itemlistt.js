import React from "react";

function itemlist({ items, onRemoveItem }) {
  return (
    <ul>
      {items.map((item) => (
        <li
          key={item.id}
          onClick={() => onRemoveItem(item.id)}
          style={{ cursor: "pointer", color: "black" }}
        >
          {item.text}
        </li>
      ))}
    </ul>
  );
}

export default itemlist;
