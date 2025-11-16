import ListGroup from "./components/ListGroup"

function App() {
    let items = ["Filming", "Gaming", "CryptoCurrencies"];
  return (
    <div>
      <ListGroup Items={items} Heading="Category"/>
    </div>
  )
}

export default App