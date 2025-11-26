import { useState } from "react";
import Header from "./components/Header";

import Users from "./components/Users";
import Footer from "./components/Footer";
import SearchBar from "./components/Searchbar";


function App() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Header />
      <div style={{ padding: "20px" }}>
        <SearchBar search={search} setSearch={setSearch} />
        <Users search={search} />
      </div>
      <Footer />
    </>
  );
}

export default App;
