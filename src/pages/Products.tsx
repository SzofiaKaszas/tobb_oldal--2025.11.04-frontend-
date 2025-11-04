import { useState } from "react";
import { NavLink } from "react-router";

export function Products() {
  const [products, setProducts] = useState([
    { id: 1, name: "termek" },
    { id: 2, name: "termekk" },
    { id: 3, name: "term" },
  ]);

  return (
    <ul>
      {products.map((p) => (
        <li>
          <NavLink to={`/product/${p.id}`}>{p.name}</NavLink>
        </li>
      ))}
    </ul>
  );
}
