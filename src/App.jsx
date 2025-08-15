import { useEffect, useState } from "react";
import "./App.css";
import Cardlist from "./components/card-list/cardlist";
import SearchBox from "./components/searchbox/searchbox";

function App() {
  const [arr, setArr] = useState([]);
  const [filteredArr, setFilteredArr] = useState([]);
  //  const arr = ["a", "b", "c", "d", "e"];
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setArr(data);
        setFilteredArr(data);
      });
  }, []);

  const onSearchChange = (e) => {
    const searchterm = e.target.value.toLowerCase();
    const filteredArr = arr.filter((item) =>
      item.name.toLowerCase().includes(searchterm)
    );
    setFilteredArr(filteredArr);
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Kitty Rolodex</h1>
      <SearchBox onChangeHandler={onSearchChange} />
      <Cardlist arr={filteredArr} />
    </div>
  );
}

export default App;
