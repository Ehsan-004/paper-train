export default function About() {
    return (
        <div className="about-page">

            <header className="about-page-header">
                <div className="about-meta">
                    <h2 className="about-title">Journal Setup Key</h2>
                    <p className="about-subtitle">Learning the traditional language of Bullet Journaling</p>
                </div>
            </header>

            <div className="about-layout-grid">

                <section className="journal-key-card">
                    <h3 className="card-sketch-title">The Signifier Key</h3>
                    <p className="about-card-desc">Rapid logging relies on this simple, structured syntax:</p>

                    <div className="key-items-list">
                        <div className="key-item-row">
                            <span className="key-symbol">•</span>
                            <div className="key-text-area">
                                <strong className="key-name">Task Bullet</strong>
                                <span className="key-description">Represents an action you need to take.</span>
                            </div>
                        </div>
                        <div className="key-item-row">
                            <span className="key-symbol">✕</span>
                            <div className="key-text-area">
                                <strong className="key-name">Completed Task</strong>
                                <span className="key-description">The action has been proudly finished.</span>
                            </div>
                        </div>
                        <div className="key-item-row">
                            <span className="key-symbol">›</span>
                            <div className="key-text-area">
                                <strong className="key-name">Migrated Task</strong>
                                <span className="key-description">Moved forward to another page or day.</span>
                            </div>
                        </div>
                        <div className="key-item-row">
                            <span className="key-symbol">—</span>
                            <div className="key-text-area">
                                <strong className="key-name">Journal Note</strong>
                                <span className="key-description">Thoughts, ideas, observations, or facts.</span>
                            </div>
                        </div>
                        <div className="key-item-row">
                            <span className="key-symbol">★</span>
                            <div className="key-text-area">
                                <strong className="key-name">Signifier: Priority</strong>
                                <span className="key-description">Placed next to tasks requiring absolute focus.</span>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="about-right-column">

                    <section className="kraft-philosophy-card">
                        <div className="kraft-paper-overlay"></div>
                        <h3 className="kraft-title">The "Slow-Tech" Philosophy</h3>
                        <p className="kraft-text">
                            This digital log is crafted with <strong>Wabi-Sabi</strong> principles—accepting imperfection and valuing simplicity.
                        </p>
                        <p className="kraft-text">
                            Unlike hyper-productive SaaS dashboards that rush your day, cozy.log encourages you to breathe, reflect, and sketch your logs piece by piece.
                        </p>
                    </section>

                    <div className="polaroid-photo-frame">
                        {/* The image area now contains your GitHub picture */}
                        <div className="polaroid-image-area">
                            <a href="https://github.com/Ehsan-004" target="_blank">
                                <img
                                    src="https://github.com/ehsan-004.png"
                                    alt="A portrait of the journal creator, Ehsan"
                                    className="polaroid-avatar"
                                />
                            </a>
                        </div>

                        {/* The caption area with a new, creative title */}
                        <div className="polaroid-caption">
                            <p className="polaroid-title">
                                Sketched in Code <a href="https://github.com/Ehsan-004" target="_blank" style={{ textDecoration: "none" }}>Ehsan-004</a>
                            </p>
                            <p className="polaroid-date">From a Blank Page</p>
                        </div>
                    </div>

                </div>

            </div>

        </div>
    );
}