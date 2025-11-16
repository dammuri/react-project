import { useState } from "react";
import { Fragment } from "react/jsx-runtime";

function ListGroup() {
  let data = ["Filming", "Gaming", "CryptoCurrencies"];
  const [selectedIndex, setSelectedIndex] = useState(-1)
  return (
    <Fragment>
      <h1>List Ghaul</h1>
      {data.length === 0 && <p>no data found</p>}
      <ul className="list-group">
        {data.map((item, index) => (
          <li
            key={index}
            className={selectedIndex === index ? "list-group-item active" : "list-group-item"}
            onClick={() => setSelectedIndex(index)}
          >
            {item}
          </li>
        ))}
      </ul>
    </Fragment>
  );
}

export default ListGroup;
