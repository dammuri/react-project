import { useState } from "react";

interface Props {
  Items : string[],
  Heading : string
}

function ListGroup({Items, Heading} : Props) {
  const [selectedIndex, setSelectedIndex] = useState(-1)
  return (
    <>
      <h1>{Heading}</h1>
      {Items.length === 0 && <p>no data found</p>}
      <ul className="list-group">
        {Items.map((item, index) => (
          <li
            key={index}
            className={selectedIndex === index ? "list-group-item active" : "list-group-item"}
            onClick={() => setSelectedIndex(index)}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
