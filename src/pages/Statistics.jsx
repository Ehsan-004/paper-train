export default function Statistics() {
    return (
        <div class="stats-page">

            <header class="stats-page-header">
                <div class="stats-meta">
                    <h2 class="stats-title">Mood & Habit Log</h2>
                    <p class="stats-subtitle">Reflecting on the rhythms of your daily journey</p>
                </div>
                <div class="stats-timeframe-selector">
                    <span class="handwritten-label">Viewing:</span>
                    <button class="timeframe-btn active">This Month</button>
                    <button class="timeframe-btn">Past Week</button>
                </div>
            </header>

            <div class="stats-stickers-row">
                <div class="sticker-card" style={{ transform: "rotate(-2deg)", backgroundColor: "var(--color-accent)" }}>
                    <span class="sticker-label">Efficiency</span>
                    <span class="sticker-value">84%</span>
                    <span class="sticker-desc">Completed Bullets</span>
                </div>
                <div class="sticker-card" style={{ transform: "rotate(3deg)", backgroundColor: "var(--color-secondary)" }}>
                    <span class="sticker-label">Cozy Streak</span>
                    <span class="sticker-value">12d</span>
                    <span class="sticker-desc">Consecutive Logs</span>
                </div>
                <div class="sticker-card" style={{ transform: "rotate(-1.5deg)", backgroundColor: "#f7cbd0" }}>
                    <span class="sticker-label">Dominant Mood</span>
                    <span class="sticker-value">Calm ☕</span>
                    <span class="sticker-desc">Based on daily check-ins</span>
                </div>
            </div>

            <div class="stats-main-grid">

                <section class="pixel-mood-card">
                    <h3 class="card-sketch-title">Mood in Pixels</h3>
                    <p class="stats-card-desc">Clicking days of the month to shade your mood</p>

                    <div class="pixel-grid-wrapper">
                        <div class="pixel-days-grid">
                            <span class="pixel-box mood-joy" title="Day 1: Joyful">1</span>
                            <span class="pixel-box mood-joy" title="Day 2: Joyful">2</span>
                            <span class="pixel-box mood-calm" title="Day 3: Calm">3</span>
                            <span class="pixel-box mood-tired" title="Day 4: Tired">4</span>
                            <span class="pixel-box mood-productive" title="Day 5: Productive">5</span>
                            <span class="pixel-box mood-calm" title="Day 6: Calm">6</span>
                            <span class="pixel-box mood-joy" title="Day 7: Joyful">7</span>
                            <span class="pixel-box mood-productive" title="Day 8: Productive">8</span>
                            <span class="pixel-box mood-productive" title="Day 9: Productive">9</span>
                            <span class="pixel-box mood-calm" title="Day 10: Calm">10</span>
                            <span class="pixel-box mood-tired" title="Day 11: Tired">11</span>
                            <span class="pixel-box mood-calm" title="Day 12: Calm">12</span>
                            <span class="pixel-box mood-joy" title="Day 13: Joyful">13</span>
                            <span class="pixel-box mood-productive" title="Day 14: Productive">14</span>
                            <span class="pixel-box mood-joy" title="Day 15: Joyful">15</span>
                            <span class="pixel-box" title="Day 16: Unlogged">16</span>
                            <span class="pixel-box" title="Day 17: Unlogged">17</span>
                            <span class="pixel-box" title="Day 18: Unlogged">18</span>
                            <span class="pixel-box" title="Day 19: Unlogged">19</span>
                            <span class="pixel-box" title="Day 20: Unlogged">20</span>
                            <span class="pixel-box" title="Day 21: Unlogged">21</span>
                            <span class="pixel-box" title="Day 22: Unlogged">22</span>
                            <span class="pixel-box" title="Day 23: Unlogged">23</span>
                            <span class="pixel-box" title="Day 24: Unlogged">24</span>
                            <span class="pixel-box" title="Day 25: Unlogged">25</span>
                            <span class="pixel-box" title="Day 26: Unlogged">26</span>
                            <span class="pixel-box" title="Day 27: Unlogged">27</span>
                            <span class="pixel-box" title="Day 28: Unlogged">28</span>
                            <span class="pixel-box" title="Day 29: Unlogged">29</span>
                            <span class="pixel-box" title="Day 30: Unlogged">30</span>
                        </div>

                        <div class="mood-legend">
                            <div class="legend-item"><span class="legend-dot mood-joy"></span> Joyful</div>
                            <div class="legend-item"><span class="legend-dot mood-calm"></span> Calm</div>
                            <div class="legend-item"><span class="legend-dot mood-productive"></span> Focused</div>
                            <div class="legend-item"><span class="legend-dot mood-tired"></span> Tired</div>
                            <div class="legend-item"><span class="legend-dot"></span> Unlogged</div>
                        </div>
                    </div>
                </section>

                <section class="shaded-chart-card">
                    <h3 class="card-sketch-title">Weekly Bullet Completion</h3>
                    <p class="stats-card-desc">Recorded logs over the course of the week</p>

                    <div class="handdrawn-bar-chart">
                        <div class="chart-grid-lines"></div>

                        <div class="chart-bars-container">
                            <div class="bar-column">
                                <div class="bar-value-wrapper">
                                    <span class="bar-percentage">90%</span>
                                    <div class="shaded-bar bar-accent" style={{ height: "90%" }}></div>
                                </div>
                                <span class="bar-label">Mon</span>
                            </div>
                            <div class="bar-column">
                                <div class="bar-value-wrapper">
                                    <span class="bar-percentage">60%</span>
                                    <div class="shaded-bar bar-primary" style={{ height: "60%" }}></div>
                                </div>
                                <span class="bar-label">Tue</span>
                            </div>
                            <div class="bar-column">
                                <div class="bar-value-wrapper">
                                    <span class="bar-percentage">45%</span>
                                    <div class="shaded-bar bar-success" style={{ height: "45%" }}></div>
                                </div>
                                <span class="bar-label">Wed</span>
                            </div>
                            <div class="bar-column">
                                <div class="bar-value-wrapper">
                                    <span class="bar-percentage">100%</span>
                                    <div class="shaded-bar bar-secondary" style={{ height: "100%" }}></div>
                                </div>
                                <span class="bar-label">Thu</span>
                            </div>
                            <div class="bar-column">
                                <div class="bar-value-wrapper">
                                    <span class="bar-percentage">80%</span>
                                    <div class="shaded-bar bar-accent" style={{ height: "80%" }}></div>
                                </div>
                                <span class="bar-label">Fri</span>
                            </div>
                            <div class="bar-column">
                                <div class="bar-value-wrapper">
                                    <span class="bar-percentage">50%</span>
                                    <div class="shaded-bar bar-primary" style={{ height: "50%" }}></div>
                                </div>
                                <span class="bar-label">Sat</span>
                            </div>
                            <div class="bar-column">
                                <div class="bar-value-wrapper">
                                    <span class="bar-percentage">30%</span>
                                    <div class="shaded-bar bar-dots" style={{ height: "30%" }}></div>
                                </div>
                                <span class="bar-label">Sun</span>
                            </div>
                        </div>
                    </div>
                </section>

            </div>

        </div>
    );
}