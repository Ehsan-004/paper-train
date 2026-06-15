import { useDispatch } from "react-redux";
import { taskActions } from "../store/task";

export default function TaskForm({ taskToEdit, onFinishEdit }) {
    const dispatch = useDispatch();

    const isEditing = !!taskToEdit;

    function handleSubmitTask(event) {
        event.preventDefault();

        const formData = new FormData(event.target);

        const name = formData.get("name");
        const category = formData.get("task-category");

        if (isEditing) {
            dispatch(taskActions.editTask({ id: taskToEdit.id, name, category }));
            if (onFinishEdit) {
                onFinishEdit();
            }
        } else {
            dispatch(taskActions.addTask({ name, category }));
        }

        event.target.reset();
    }

    return (
        <section className="task-input-section">
            <div className="paper-rip-edge"></div>
            <form className="task-input-form" onSubmit={handleSubmitTask}>
                <div className="input-line-group">
                    <span className="bullet-signifier-select" title="Choose bullet signifier">•</span>
                    <input type="text" name="name" className="ruled-line-input" placeholder="Start writing something to record..."
                        defaultValue={taskToEdit ? taskToEdit.name : ""}
                        required
                    />
                </div>
                <div className="input-metadata-row">
                    <div className="tag-selector-group">
                        <span className="selector-label">Categorize:</span>

                        <label className="tag-badge-select" style={{ "--tag-bg": "var(--color-accent)" }}>
                            <input type="radio" name="task-category" value="Personal"
                                defaultChecked={taskToEdit?.category === "Personal"}
                            />
                            <span>Personal</span>
                        </label>

                        <label className="tag-badge-select" style={{ "--tag-bg": "var(--color-primary)" }}>
                            <input type="radio" name="task-category" value="Work"
                                defaultChecked={taskToEdit?.category === "Work"}
                            />
                            <span>Work</span>
                        </label>

                        <label className="tag-badge-select" style={{ "--tag-bg": "var(--color-secondary)" }}>
                            <input type="radio" name="task-category" value="Health"
                                defaultChecked={taskToEdit?.category === "Health"}
                            />
                            <span>Health</span>
                        </label>

                        <label className="tag-badge-select">
                            <input type="radio" name="task-category" value="Note"
                                defaultChecked={taskToEdit?.category === "Note"}
                            />
                            <span>Note</span>
                        </label>

                    </div>
                    <div className="form-actions-group">
                        <button type="submit" className="submit-bullet-btn">
                            {isEditing ? "💾 Update Entry" : "✏️ Record Entry"}
                        </button>
                        {isEditing && (
                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={() => {
                                    onFinishEdit();
                                    document.querySelector(".task-input-form").reset();
                                }}
                            >
                                ❌ Cancel
                            </button>
                        )}
                    </div>


                </div>
            </form>
        </section>
    );
}