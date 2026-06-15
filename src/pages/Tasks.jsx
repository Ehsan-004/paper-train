import { useSelector } from "react-redux";
import TaskItem from "../components/TaskItem";
import TaskForm from "../components/NewTask";
import { useRef, useState } from "react";
import FilterButton from "../components/FilterButton";


export default function TaskContent() {
    const [activeFilter, setActiveFilter] = useState("all");
    const [searchText, setSearchText] = useState(null);
    const [taskToEdit, setTaskToEdit] = useState(null);
    const { tasks } = useSelector(state => state.tasks);
    const searchRef = useRef();

    function handleSearch() {
        setSearchText(searchRef.current.value);
    }

    function handleStartEdit(task) {
        setTaskToEdit(task);
    }

    function handleCancelOrFinishEdit() {
        setTaskToEdit(null);
    }

    function handleFilterTasks(filterName) {
        setActiveFilter(filterName);
    }

    let tasksToShow = activeFilter === "all"
        ? tasks
        : tasks.filter(task => task.status === activeFilter);

    if (searchText) {
        tasksToShow = tasksToShow.filter(task => {
            const matchesSearch = task.name.toLowerCase().includes(searchText.toLowerCase());
            return matchesSearch;
        });
    }

    return (
        <>
            <div className="tasks-page">

                <header className="tasks-page-header">
                    <div className="tasks-meta">
                        <h2 className="tasks-title">Daily Log</h2>
                        <p className="tasks-subtitle">Keep track of today's thoughts & actions</p>
                    </div>

                    <div className="tasks-toolbar">
                        <div className="search-wrapper">
                            <input
                                ref={searchRef}
                                onChange={handleSearch}
                                type="text"
                                className="sketchy-search"
                                placeholder="Search bullets..."
                            />
                            <span className="search-icon">🔍</span>
                        </div>

                        <div className="filter-pills">
                            <button
                                onClick={() => setActiveFilter("all")}
                                className={`filter-pill ${activeFilter === "all" ? "active" : ""}`}
                            >
                                All Log
                            </button>
                            <button
                                onClick={() => setActiveFilter("active")}
                                className={`filter-pill ${activeFilter === "active" ? "active" : ""}`}
                            >
                                Tasks •
                            </button>
                            <button
                                onClick={() => setActiveFilter("completed")}
                                className={`filter-pill ${activeFilter === "completed" ? "active" : ""}`}
                            >
                                Completed ✕
                            </button>
                            <button
                                onClick={() => setActiveFilter("migrated")}
                                className={`filter-pill ${activeFilter === "migrated" ? "active" : ""}`}
                            >
                                Migrated ›
                            </button>
                            <button
                                onClick={() => setActiveFilter("note")}
                                className={`filter-pill ${activeFilter === "note" ? "active" : ""}`}
                            >
                            </button>
                        </div>
                    </div>
                </header>

                <TaskForm taskToEdit={taskToEdit} onFinishEdit={handleCancelOrFinishEdit} />

                <section className="task-list-section">
                    <div className="notebook-sheet-lines">

                        {tasksToShow.map(task => (
                            <TaskItem
                                key={task.id}
                                {...task}
                                onEdit={handleStartEdit}
                            />
                        ))}

                    </div>
                </section>

            </div>
        </>
    );
}