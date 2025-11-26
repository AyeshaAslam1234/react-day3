import { useRef } from "react";

const SearchBar = ({ search, setSearch }) => {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div style={{ margin: "20px 0" }}>
      <input
        ref={inputRef}
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "10px", width: "250px" }}
      />

      <button onClick={focusInput} style={{ marginLeft: "10px", padding: "10px" }}>
        Focus Input
      </button>
    </div>
  );
};

export default SearchBar;
