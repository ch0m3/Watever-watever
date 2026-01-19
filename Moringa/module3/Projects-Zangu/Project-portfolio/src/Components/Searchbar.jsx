
export const SearchBar =({ searchTerm, setSearchTerm }) => {
  return (
    <div className="card">
      <input
        type="text"
        placeholder="Search Projects"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />
    </div>
  );
}


