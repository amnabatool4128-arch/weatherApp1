function SearchBox({ city, setCity, onSearch }) {
  return (
    <>
      <input
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
      />
      <button onClick={onSearch}>Get Weather</button>
    </>
  );
}

export default SearchBox;
