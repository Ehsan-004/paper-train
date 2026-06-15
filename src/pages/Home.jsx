export default function Home() {
    const now = new Date();

    const day = now.getDate();
    const monthName = now.toLocaleString('en-US', { month: 'long' });
    const year = now.getFullYear();


    return (
        <>
            <div className="home-page">
                <header className="home-header">
                    <div className="greeting-box">
                        <span className="handwritten-tag">Hello, Planner! ✨</span>
                        <h2 className="home-title">Your Creative Space</h2>
                        <p className="home-intro">Flip through the tabs or log your thoughts. Today is a brand new page.</p>
                    </div>
                    <div className="date-badge">
                        <span className="date-month">{monthName}</span>
                        <span className="date-day">{day}</span>
                        <span className="date-year">{year}</span>
                    </div>
                </header>

                <div className="home-grid">

                    <section className="sticky-note-card">
                        <div className="tape-element"></div>
                        <h3 className="sticky-title">Today's Focus</h3>
                        <p className="sticky-text">"Progress over perfection. Sketch out three tasks, take deep breaths, and enjoy a warm cup of coffee."</p>
                        <div className="sticky-footer">
                            <span className="heart-icon">♥</span> Hand-written note
                        </div>
                    </section>

                    <section className="index-guide-card">
                        <h3 className="card-sketch-title">Quick Navigation</h3>
                        <ul className="journal-index-list">
                            <li>
                                <span className="dotted-leader">Daily Log (Tasks)</span>
                                <span className="page-num">p. 02</span>
                            </li>
                            <li>
                                <span className="dotted-leader">Mood & Analytics</span>
                                <span className="page-num">p. 03</span>
                            </li>
                            <li>
                                <span className="dotted-leader">About the Journal</span>
                                <span className="page-num">p. 04</span>
                            </li>
                            <li>
                                <span className="dotted-leader">Preferences & Settings</span>
                                <span className="page-num">p. 05</span>
                            </li>
                        </ul>
                    </section>

                    <section className="habit-tracker-card">
                        <h3 className="card-sketch-title">Weekly Tracker</h3>
                        <p className="habit-subtitle">Hydration & Mindfulness</p>
                        <div className="habit-tracker-grid">
                            <div className="habit-row">
                                <span className="habit-label">💧 Water</span>
                                <div className="habit-days">
                                    <span className="habit-dot completed" title="Monday">M</span>
                                    <span className="habit-dot completed" title="Tuesday">T</span>
                                    <span className="habit-dot" title="Wednesday">W</span>
                                    <span className="habit-dot" title="Thursday">T</span>
                                    <span className="habit-dot" title="Friday">F</span>
                                    <span className="habit-dot" title="Saturday">S</span>
                                    <span className="habit-dot" title="Sunday">S</span>
                                </div>
                            </div>
                            <div className="habit-row">
                                <span className="habit-label">🧘 Meditate</span>
                                <div className="habit-days">
                                    <span className="habit-dot completed" title="Monday">M</span>
                                    <span className="habit-dot" title="Tuesday">T</span>
                                    <span className="habit-dot" title="Wednesday">W</span>
                                    <span className="habit-dot" title="Thursday">T</span>
                                    <span className="habit-dot" title="Friday">F</span>
                                    <span className="habit-dot" title="Saturday">S</span>
                                    <span className="habit-dot" title="Sunday">S</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="quote-card">
                        <p className="quote-text">"There is beauty in the slightly imperfect, handcrafted strokes of everyday life."</p>
                        <span className="quote-author">— Wabi-Sabi Wisdom</span>
                    </section>

                </div>
            </div>
        </>
    );
}