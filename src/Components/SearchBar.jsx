export default function SearchBar({ query, setQuery }) {
  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => {
        console.log("Typing:", e.target.value);
        setQuery(e.target.value);
      }}
    />
  );
}