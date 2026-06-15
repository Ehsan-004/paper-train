export default function TaskContent() {
    return (
        <>
            <div class="tasks-page">

                <header class="tasks-page-header">
                    <div class="tasks-meta">
                        <h2 class="tasks-title">Daily Log</h2>
                        <p class="tasks-subtitle">Keep track of today's thoughts & actions</p>
                    </div>

                    <div class="tasks-toolbar">
                        <div class="search-wrapper">
                            <input type="text" class="sketchy-search" placeholder="Search bullets..." />
                            <span class="search-icon">🔍</span>
                        </div>

                        <div class="filter-pills">
                            <button class="filter-pill active">All Log</button>
                            <button class="filter-pill">Tasks •</button>
                            <button class="filter-pill">Completed ✕</button>
                            <button class="filter-pill">Notes —</button>
                        </div>
                    </div>
                </header>

                <section class="task-input-section">
                    <div class="paper-rip-edge"></div>
                    <form class="task-input-form" onsubmit="event.preventDefault();">
                        <div class="input-line-group">
                            <span class="bullet-signifier-select" title="Choose bullet signifier">•</span>
                            <input type="text" class="ruled-line-input" placeholder="Start writing something to record..." required />
                        </div>
                        <div class="input-metadata-row">
                            <div class="tag-selector-group">
                                <span class="selector-label">Categorize:</span>
                                <button type="button" class="tag-badge-select active" style={{ "--tag-bg": "var(--color-accent)" }}>Personal</button>
                                <button type="button" class="tag-badge-select" style={{ "--tag-bg": "var(--color-primary)" }}>Work</button>
                                <button type="button" class="tag-badge-select" style={{ "--tag-bg": "var(--color-secondary)" }}>Health</button>
                            </div>
                            <button type="submit" class="submit-bullet-btn">✏️ Record Entry</button>
                        </div>
                    </form>
                </section>

                <section class="task-list-section">
                    <div class="notebook-sheet-lines">

                        <div class="task-item">
                            <div class="task-left">
                                <button class="signifier-trigger task-bullet" title="Mark as Completed">
                                    <span class="signifier-symbol">•</span>
                                </button>
                                <div class="task-content">
                                    <span class="task-text">Brew a fresh pot of chamomile tea and read 10 pages</span>
                                    <div class="task-meta-tags">
                                        <span class="tag-badge-label" style={{ backgroundColor: "var(--color-accent)" }}>Personal</span>
                                        <span class="task-time-stamp">09:15 AM</span>
                                    </div>
                                </div>
                            </div>
                            <div class="task-actions">
                                <button class="action-btn edit-btn" title="Edit Bullet">✎</button>
                                <button class="action-btn delete-btn" title="Erase Bullet">🗑</button>
                            </div>
                        </div>

                        <div class="task-item completed">
                            <div class="task-left">
                                <button class="signifier-trigger task-complete" title="Mark as Uncompleted">
                                    <span class="signifier-symbol">✕</span>
                                </button>
                                <div class="task-content">
                                    <span class="task-text">Sketch structural layout prototypes for the new portfolio page</span>
                                    <div class="task-meta-tags">
                                        <span class="tag-badge-label" style={{ backgroundColor: "var(--color-primary)" }}>Work</span>
                                        <span class="task-time-stamp">11:30 AM</span>
                                    </div>
                                </div>
                            </div>
                            <div class="task-actions">
                                <button class="action-btn edit-btn" title="Edit Bullet">✎</button>
                                <button class="action-btn delete-btn" title="Erase Bullet">🗑</button>
                            </div>
                        </div>

                        <div class="task-item migrated">
                            <div class="task-left">
                                <button class="signifier-trigger task-migrated" title="Status: Migrated">
                                    <span class="signifier-symbol">›</span>
                                </button>
                                <div class="task-content">
                                    <span class="task-text">Go to the local farmers market for honey and lavender flowers</span>
                                    <div class="task-meta-tags">
                                        <span class="tag-badge-label" style={{ backgroundColor: "var(--color-secondary)" }}>Health</span>
                                        <span class="task-time-stamp">Migrated</span>
                                    </div>
                                </div>
                            </div>
                            <div class="task-actions">
                                <button class="action-btn edit-btn" title="Edit Bullet">✎</button>
                                <button class="action-btn delete-btn" title="Erase Bullet">🗑</button>
                            </div>
                        </div>
                        <div class="task-item note">
                            <div class="task-left">
                                <div class="signifier-trigger note-dash" title="Journal Note">
                                    <span class="signifier-symbol">—</span>
                                </div>
                                <div class="task-content">
                                    <span class="task-text">Feeling exceptionally calm today. The sound of rain outside makes sketching inside highly peaceful.</span>
                                    <div class="task-meta-tags">
                                        <span class="task-time-stamp">03:45 PM</span>
                                    </div>
                                </div>
                            </div>
                            <div class="task-actions">
                                <button class="action-btn edit-btn" title="Edit Bullet">✎</button>
                                <button class="action-btn delete-btn" title="Erase Bullet">🗑</button>
                            </div>
                        </div>

                    </div>
                </section>

            </div>
        </>
    );
}