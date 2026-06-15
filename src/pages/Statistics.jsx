export default function Statistics() {
    return (
        <div className="stats-page">

            <header className="stats-page-header">
                <div className="stats-meta">
                    <h2 className="stats-title">Mood & Habit Log</h2>
                    <p className="stats-subtitle">Reflecting on the rhythms of your daily journey</p>
                </div>
                <div className="stats-timeframe-selector">
                    <span className="handwritten-label">Viewing:</span>
                    <button className="timeframe-btn active">This Month</button>
                    <button className="timeframe-btn">Past Week</button>
                </div>
            </header>

            <div className="stats-stickers-row">
                <div className="sticker-card" style={{ transform: "rotate(-2deg)", backgroundColor: "var(--color-accent)" }}>
                    <span className="sticker-label">Efficiency</span>
                    <span className="sticker-value">84%</span>
                    <span className="sticker-desc">Completed Bullets</span>
                </div>
                <div className="sticker-card" style={{ transform: "rotate(3deg)", backgroundColor: "var(--color-secondary)" }}>
                    <span className="sticker-label">Cozy Streak</span>
                    <span className="sticker-value">12d</span>
                    <span className="sticker-desc">Consecutive Logs</span>
                </div>
                <div className="sticker-card" style={{ transform: "rotate(-1.5deg)", backgroundColor: "#f7cbd0" }}>
                    <span className="sticker-label">Dominant Mood</span>
                    <span className="sticker-value">Calm ☕</span>
                    <span className="sticker-desc">Based on daily check-ins</span>
                </div>
            </div>

            <div className="stats-main-grid">

                <section className="pixel-mood-card">
                    <h3 className="card-sketch-title">Mood in Pixels</h3>
                    <p className="stats-card-desc">Clicking days of the month to shade your mood</p>

                    <div className="pixel-grid-wrapper">
                        <div className="pixel-days-grid">
                            <span className="pixel-box mood-joy" title="Day 1: Joyful">1</span>
                            <span className="pixel-box mood-joy" title="Day 2: Joyful">2</span>
                            <span className="pixel-box mood-calm" title="Day 3: Calm">3</span>
                            <span className="pixel-box mood-tired" title="Day 4: Tired">4</span>
                            <span className="pixel-box mood-productive" title="Day 5: Productive">5</span>
                            <span className="pixel-box mood-calm" title="Day 6: Calm">6</span>
                            <span className="pixel-box mood-joy" title="Day 7: Joyful">7</span>
                            <span className="pixel-box mood-productive" title="Day 8: Productive">8</span>
                            <span className="pixel-box mood-productive" title="Day 9: Productive">9</span>
                            <span className="pixel-box mood-calm" title="Day 10: Calm">10</span>
                            <span className="pixel-box mood-tired" title="Day 11: Tired">11</span>
                            <span className="pixel-box mood-calm" title="Day 12: Calm">12</span>
                            <span className="pixel-box mood-joy" title="Day 13: Joyful">13</span>
                            <span className="pixel-box mood-productive" title="Day 14: Productive">14</span>
                            <span className="pixel-box mood-joy" title="Day 15: Joyful">15</span>
                            <span className="pixel-box" title="Day 16: Unlogged">16</span>
                            <span className="pixel-box" title="Day 17: Unlogged">17</span>
                            <span className="pixel-box" title="Day 18: Unlogged">18</span>
                            <span className="pixel-box" title="Day 19: Unlogged">19</span>
                            <span className="pixel-box" title="Day 20: Unlogged">20</span>
                            <span className="pixel-box" title="Day 21: Unlogged">21</span>
                            <span className="pixel-box" title="Day 22: Unlogged">22</span>
                            <span className="pixel-box" title="Day 23: Unlogged">23</span>
                            <span className="pixel-box" title="Day 24: Unlogged">24</span>
                            <span className="pixel-box" title="Day 25: Unlogged">25</span>
                            <span className="pixel-box" title="Day 26: Unlogged">26</span>
                            <span className="pixel-box" title="Day 27: Unlogged">27</span>
                            <span className="pixel-box" title="Day 28: Unlogged">28</span>
                            <span className="pixel-box" title="Day 29: Unlogged">29</span>
                            <span className="pixel-box" title="Day 30: Unlogged">30</span>
                        </div>

                        <div className="mood-legend">
                            <div className="legend-item"><span className="legend-dot mood-joy"></span> Joyful</div>
                            <div className="legend-item"><span className="legend-dot mood-calm"></span> Calm</div>
                            <div className="legend-item"><span className="legend-dot mood-productive"></span> Focused</div>
                            <div className="legend-item"><span className="legend-dot mood-tired"></span> Tired</div>
                            <div className="legend-item"><span className="legend-dot"></span> Unlogged</div>
                        </div>
                    </div>
                </section>

                <section className="shaded-chart-card">
                    <h3 className="card-sketch-title">Weekly Bullet Completion</h3>
                    <p className="stats-card-desc">Recorded logs over the course of the week</p>

                    <div className="handdrawn-bar-chart">
                        <div className="chart-grid-lines"></div>

                        <div className="chart-bars-container">
                            <div className="bar-column">
                                <div className="bar-value-wrapper">
                                    <span className="bar-percentage">90%</span>
                                    <div className="shaded-bar bar-accent" style={{ height: "90%" }}></div>
                                </div>
                                <span className="bar-label">Mon</span>
                            </div>
                            <div className="bar-column">
                                <div className="bar-value-wrapper">
                                    <span className="bar-percentage">60%</span>
                                    <div className="shaded-bar bar-primary" style={{ height: "60%" }}></div>
                                </div>
                                <span className="bar-label">Tue</span>
                            </div>
                            <div className="bar-column">
                                <div className="bar-value-wrapper">
                                    <span className="bar-percentage">45%</span>
                                    <div className="shaded-bar bar-success" style={{ height: "45%" }}></div>
                                </div>
                                <span className="bar-label">Wed</span>
                            </div>
                            <div className="bar-column">
                                <div className="bar-value-wrapper">
                                    <span className="bar-percentage">100%</span>
                                    <div className="shaded-bar bar-secondary" style={{ height: "100%" }}></div>
                                </div>
                                <span className="bar-label">Thu</span>
                            </div>
                            <div className="bar-column">
                                <div className="bar-value-wrapper">
                                    <span className="bar-percentage">80%</span>
                                    <div className="shaded-bar bar-accent" style={{ height: "80%" }}></div>
                                </div>
                                <span className="bar-label">Fri</span>
                            </div>
                            <div className="bar-column">
                                <div className="bar-value-wrapper">
                                    <span className="bar-percentage">50%</span>
                                    <div className="shaded-bar bar-primary" style={{ height: "50%" }}></div>
                                </div>
                                <span className="bar-label">Sat</span>
                            </div>
                            <div className="bar-column">
                                <div className="bar-value-wrapper">
                                    <span className="bar-percentage">30%</span>
                                    <div className="shaded-bar bar-dots" style={{ height: "30%" }}></div>
                                </div>
                                <span className="bar-label">Sun</span>
                            </div>
                        </div>
                    </div>
                </section>

            </div>

        </div>
    );
}