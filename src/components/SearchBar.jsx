const SearchBar = ({ value, onChange }) => {
  return (
    <div className="w-full max-w-xl mx-auto mb-8">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by author name..."
        className="w-full px-5 py-3 rounded-full border border-gray-300 shadow-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent text-base"
      />
    </div>
  )
}

export default SearchBar