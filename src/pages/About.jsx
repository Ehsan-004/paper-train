export default function About() {
    return (
        <div class="about-page">

            <header class="about-page-header">
                <div class="about-meta">
                    <h2 class="about-title">Journal Setup Key</h2>
                    <p class="about-subtitle">Learning the traditional language of Bullet Journaling</p>
                </div>
            </header>

            <div class="about-layout-grid">

                <section class="journal-key-card">
                    <h3 class="card-sketch-title">The Signifier Key</h3>
                    <p class="about-card-desc">Rapid logging relies on this simple, structured syntax:</p>

                    <div class="key-items-list">
                        <div class="key-item-row">
                            <span class="key-symbol">•</span>
                            <div class="key-text-area">
                                <strong class="key-name">Task Bullet</strong>
                                <span class="key-description">Represents an action you need to take.</span>
                            </div>
                        </div>
                        <div class="key-item-row">
                            <span class="key-symbol">✕</span>
                            <div class="key-text-area">
                                <strong class="key-name">Completed Task</strong>
                                <span class="key-description">The action has been proudly finished.</span>
                            </div>
                        </div>
                        <div class="key-item-row">
                            <span class="key-symbol">›</span>
                            <div class="key-text-area">
                                <strong class="key-name">Migrated Task</strong>
                                <span class="key-description">Moved forward to another page or day.</span>
                            </div>
                        </div>
                        <div class="key-item-row">
                            <span class="key-symbol">—</span>
                            <div class="key-text-area">
                                <strong class="key-name">Journal Note</strong>
                                <span class="key-description">Thoughts, ideas, observations, or facts.</span>
                            </div>
                        </div>
                        <div class="key-item-row">
                            <span class="key-symbol">★</span>
                            <div class="key-text-area">
                                <strong class="key-name">Signifier: Priority</strong>
                                <span class="key-description">Placed next to tasks requiring absolute focus.</span>
                            </div>
                        </div>
                    </div>
                </section>

                <div class="about-right-column">

                    <section class="kraft-philosophy-card">
                        <div class="kraft-paper-overlay"></div>
                        <h3 class="kraft-title">The "Slow-Tech" Philosophy</h3>
                        <p class="kraft-text">
                            This digital log is crafted with <strong>Wabi-Sabi</strong> principles—accepting imperfection and valuing simplicity.
                        </p>
                        <p class="kraft-text">
                            Unlike hyper-productive SaaS dashboards that rush your day, cozy.log encourages you to breathe, reflect, and sketch your logs piece by piece.
                        </p>
                    </section>

                    <section class="polaroid-wrapper">
                        <div class="tape-corner top-left"></div>
                        <div class="tape-corner top-right"></div>

                        <div class="polaroid-photo-frame">
                            <div class="polaroid-image-area">
                                <div class="polaroid-doodle">
                                    ☕☕☕
                                </div>
                            </div>
                            <div class="polaroid-caption">
                                <p class="polaroid-title">Handcrafted in Haarlem</p>
                                <p class="polaroid-date">June 2026</p>
                            </div>
                        </div>
                    </section>

                </div>

            </div>

        </div>
    );
}