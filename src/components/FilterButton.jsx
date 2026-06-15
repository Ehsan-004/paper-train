export default function FilterButton({ filterType, children }) {
    return (
        <button
            onClick={() => setActiveFilter(filterType)}
            className={`filter-pill ${activeFilter === filterType ? "active" : ""}`}
        >
            children
        </button>
    );
}