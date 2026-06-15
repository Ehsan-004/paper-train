import { useDispatch } from "react-redux";
import { taskActions } from "../store/task";

const statusMap = {
    active: {
        className: "task-bullet",
        symbol: "•"
    },
    completed: {
        className: "task-complete",
        symbol: "✕"
    },
    migrated: {
        className: "task-migrated",
        symbol: "›"
    },
    note: {
        className: "note-dash",
        symbol: "—"
    }
};

const categoryColors = {
    Personal: "var(--color-accent)",
    Work: "var(--color-primary)",
    Health: "var(--color-secondary)",
    Note: undefined
};

export default function TaskItem({ id, name, category, status, createdAt, onEdit }) {
    const dispatch = useDispatch();

    const bgColor = categoryColors[category];

    const { className: cssClass, symbol } = statusMap[status];

    function handleDelete() {
        dispatch(taskActions.deleteTask({ id }))
    }

    function handleEdit() {
        onEdit({ id, name, category });
    }

    function handleChangeStatus() {
        let newStatus = "completed";
        if (status === "active")
            newStatus = "completed";

        else if (status === "completed")
            newStatus = "migrated";

        else if (status === "migrated")
            newStatus = "active";

        dispatch(taskActions.updateStatus({ id, status: newStatus }))
    }

    return (
        <div className="task-item migrated">
            <div className="task-left">
                {category === "Note" && (
                    <div className="note-dash" title="Journal Note">
                        <span>—</span>
                    </div>
                )}
                {category !== "Note" && (
                    <button onClick={handleChangeStatus} className={`signifier-trigger ${cssClass}`} title={`Status: ${status}`}>
                        <span className="signifier-symbol">{symbol}</span>
                    </button>
                )}

                <div className="task-content">
                    <span className="task-text">{name}</span>
                    <div className="task-meta-tags">
                        <span className="tag-badge-label" style={{ backgroundColor: bgColor }}>{category}</span>
                        <span className="task-time-stamp">{status !== "migrated" ? createdAt : "migrated"}</span>
                    </div>
                </div>
            </div>
            <div className="task-actions">
                <button onClick={handleEdit} className="action-btn edit-btn" title="Edit Bullet">✎</button>
                <button onClick={handleDelete} className="action-btn delete-btn" title="Erase Bullet">🗑</button>
            </div>
        </div >
    );
}