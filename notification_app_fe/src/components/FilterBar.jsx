
function FilterBar({ setSelectedType }) {
  return (
    <div>
      <button onClick={() => setSelectedType("All")}>All</button>
      <button onClick={() => setSelectedType("Placement")}>Placement</button>
      <button onClick={() => setSelectedType("Result")}>Result</button>
      <button onClick={() => setSelectedType("Event")}>Event</button>
    </div>
  );
}

export default FilterBar;
