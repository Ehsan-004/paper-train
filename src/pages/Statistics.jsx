import { useDispatch, useSelector } from "react-redux";
import { taskActions } from "../store/task";
import { tasksStatistics } from "../util/statisticData";

export default function Statistics() {
    const dispatch = useDispatch();
    const { tasks } = useSelector(state => state.tasks);
    const stats = tasksStatistics(tasks);

    const mainCategoriesCount = stats.workTasks + stats.personalTasks + stats.healthTasks;

    const backgroundStyle = `conic-gradient(
    var(--color-primary) 0% ${stats.percentages.work}%,
    var(--color-accent) ${stats.percentages.work}% ${stats.percentages.work + stats.percentages.personal}%,
    var(--color-secondary) ${stats.percentages.work + stats.percentages.personal}% 100%
)`;

    return (
        <div class="analytics-carousel-wrapper">

            <div class="carousel-indicator">
                <span>📖 Swipe left/right to flip pages</span>
                <div class="page-indicators">
                    <span class="indicator-dot active"></span>
                    <span class="indicator-dot"></span>
                </div>
            </div>

            <div class="analytics-carousel">

                <article class="analytics-page-slide page-one">
                    <div class="slide-header">
                        <span class="page-num-indicator">p. 03 (a)</span>
                        <h3 class="slide-title">Rhythm & Overview</h3>
                    </div>

                    <div class="overview-stickies-grid">
                        <div class="overview-sticky-note note-yellow">
                            <div class="tape-element"></div>
                            <span class="sticky-tag">Efficiency</span>
                            <span class="sticky-big-stat">{stats.efficiency}%</span>
                            <p class="sticky-explanation">Completed vs. total logged tasks</p>
                        </div>

                        <div class="overview-sticky-note note-pink">
                            <div class="tape-element"></div>
                            <span class="sticky-tag">Current Streak</span>
                            <span class="sticky-big-stat">0d</span>
                            <p class="sticky-explanation">Consecutive active journal days</p>
                        </div>
                    </div>

                    <div class="overview-stats-grid">
                        <div class="receipt-stats-card">
                            <h4 class="receipt-title">Bullet Ledger</h4>
                            <div class="receipt-divider"></div>
                            <ul class="receipt-items">
                                <li class="receipt-row">
                                    <span>Total Logs Recoded</span>
                                    <span class="receipt-value">{stats.totalTasks}</span>
                                </li>
                                <li class="receipt-row">
                                    <span>✕ Completed Bullets</span>
                                    <span class="receipt-value text-success">{stats.completedTasks}</span>
                                </li>
                                <li class="receipt-row">
                                    <span>• Active To-Dos</span>
                                    <span class="receipt-value text-accent">{stats.activeTasks}</span>
                                </li>
                                <li class="receipt-row">
                                    <span>› Migrated Bullets</span>
                                    <span class="receipt-value text-warning">{stats.migratedTasks}</span>
                                </li>
                            </ul>
                        </div>

                        <div class="dominant-cat-card">
                            <span class="stamp-icon">★</span>
                            <span class="dominant-label">Primary Focus</span>
                            <h4 class="dominant-value">Work</h4>
                            <p class="dominant-desc">Holding the largest volume of scheduled bullets.</p>
                        </div>
                    </div>

                    <div class="task-counters-section">
                        <h4 class="section-label-inline">Bullet volume per index:</h4>
                        <div class="sticky-tabs-grid">
                            <div class="sticky-tab-badge" style={{ "--tab-color": "var(--color-primary)" }}>
                                <span class="tab-badge-title">Work</span>
                                <span class="tab-badge-count">{stats.workTasks} tasks</span>
                            </div>

                            <div class="sticky-tab-badge" style={{ "--tab-color": "var(--color-accent)" }}>
                                <span class="tab-badge-title">Personal</span>
                                <span class="tab-badge-count">{stats.personalTasks} tasks</span>
                            </div>

                            <div class="sticky-tab-badge" style={{ "--tab-color": "var(--color-secondary)" }}>
                                <span class="tab-badge-title">Health</span>
                                <span class="tab-badge-count">{stats.healthTasks} tasks</span>
                            </div>

                            {/* <div class="sticky-tab-badge" style={{ "--tab-color": "#cbdad5" }}>
                                <span class="tab-badge-title">Study</span>
                                <span class="tab-badge-count">5 tasks</span>
                            </div> */}
                        </div>
                    </div>
                </article>

                <article class="analytics-page-slide page-two">
                    <div class="slide-header">
                        <span class="page-num-indicator">p. 03 (b)</span>
                        <h3 class="slide-title">Visual Allocation</h3>
                    </div>

                    <div class="charts-container-grid">

                        <div class="pie-chart-block">
                            <h4 class="card-sketch-title">Category Distribution</h4>

                            <div class="pie-chart-wrapper">
                                <div class="analog-pie-chart" style={{ background: backgroundStyle }}
                                ></div>

                                <div class="pie-legend">
                                    <div class="legend-chip">
                                        <span
                                            class="chip-color"
                                            style={{ backgroundColor: "var(--color-primary)" }}
                                        ></span>
                                        Work ({stats.percentages.work}%)
                                    </div>

                                    <div class="legend-chip">
                                        <span
                                            class="chip-color"
                                            style={{ backgroundColor: "var(--color-accent)" }}
                                        ></span>
                                        Personal ({stats.percentages.personal}%)
                                    </div>

                                    <div class="legend-chip">
                                        <span
                                            class="chip-color"
                                            style={{ backgroundColor: "var(--color-secondary)" }}
                                        ></span>
                                        Health ({stats.percentages.health}%)
                                    </div>

                                </div>
                            </div>
                        </div>

                        <div class="bar-chart-block">
                            <h4 class="card-sketch-title">Weekly Completed Bullets</h4>

                            <div class="handdrawn-bar-chart">
                                <div class="chart-grid-lines"></div>
                                <div class="chart-bars-container">
                                    <div class="bar-column">
                                        <div class="bar-value-wrapper">
                                            <span class="bar-percentage">6</span>
                                            <div class="shaded-bar bar-accent" style={{ height: "60%" }}></div>
                                        </div>
                                        <span class="bar-label">M</span>
                                    </div>
                                    <div class="bar-column">
                                        <div class="bar-value-wrapper">
                                            <span class="bar-percentage">4</span>
                                            <div class="shaded-bar bar-primary" style={{ height: "40%" }}></div>
                                        </div>
                                        <span class="bar-label">T</span>
                                    </div>
                                    <div class="bar-column">
                                        <div class="bar-value-wrapper">
                                            <span class="bar-percentage">8</span>
                                            <div class="shaded-bar bar-success" style={{ height: "80%" }}></div>
                                        </div>
                                        <span class="bar-label">W</span>
                                    </div>
                                    <div class="bar-column">
                                        <div class="bar-value-wrapper">
                                            <span class="bar-percentage">10</span>
                                            <div class="shaded-bar bar-secondary" style={{ height: "100%" }}></div>
                                        </div>
                                        <span class="bar-label">T</span>
                                    </div>
                                    <div class="bar-column">
                                        <div class="bar-value-wrapper">
                                            <span class="bar-percentage">7</span>
                                            <div class="shaded-bar bar-accent" style={{ height: "70%" }}></div>
                                        </div>
                                        <span class="bar-label">F</span>
                                    </div>
                                    <div class="bar-column">
                                        <div class="bar-value-wrapper">
                                            <span class="bar-percentage">3</span>
                                            <div class="shaded-bar bar-primary" style={{ height: "30%" }}></div>
                                        </div>
                                        <span class="bar-label">S</span>
                                    </div>
                                    <div class="bar-column">
                                        <div class="bar-value-wrapper">
                                            <span class="bar-percentage">2</span>
                                            <div class="shaded-bar bar-dots" style={{ height: "20%" }}></div>
                                        </div>
                                        <span class="bar-label">S</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div class="productivity-summary-footer">
                        <h4 class="section-label-inline">Summary Notes:</h4>
                        <div class="summary-cards-row">
                            {/* <div class="summary-card">
                                <span class="summary-meta">Peak Activity</span>
                                <strong class="summary-fact">Thursday</strong>
                            </div> */}
                            <div class="summary-card">
                                <span class="summary-meta">Peak Efficiency</span>
                                <strong class="summary-fact">{stats.peakStatus}</strong>
                            </div>
                            <div class="summary-card">
                                <span class="summary-meta font-bold">Total Finished</span>
                                <strong class="summary-fact text-success">{stats.completedTasks} Bullets</strong>
                            </div>
                        </div>
                    </div>
                </article>

            </div>
        </div>
    );
}
