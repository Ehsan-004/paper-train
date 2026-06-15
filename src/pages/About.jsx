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

                    <section className="polaroid-wrapper">
                        <div className="tape-corner top-left"></div>
                        <div className="tape-corner top-right"></div>

                        <div className="polaroid-photo-frame">
                            <div className="polaroid-image-area">
                                <div className="polaroid-doodle">
                                    ☕☕☕
                                </div>
                            </div>
                            <div className="polaroid-caption">
                                <p className="polaroid-title">Handcrafted in Haarlem</p>
                                <p className="polaroid-date">June 2026</p>
                            </div>
                        </div>
                    </section>

                </div>

            </div>

        </div>
    );
}