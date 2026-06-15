export default function Settings() {
    return (
        <div className="settings-page">

            <header className="settings-page-header">
                <div className="settings-meta">
                    <h2 className="settings-title">Journal Setup</h2>
                    <p className="settings-subtitle">Tune your analog configuration and layout parameters</p>
                </div>
            </header>

            <form className="settings-form" onsubmit="event.preventDefault();">

                <div className="settings-layout">

                    <div className="settings-main-card">
                        <div className="settings-section">
                            <h3 className="settings-section-title">🖋️ Inkwell Selection</h3>
                            <p className="settings-section-desc">Choose the ink color family used for lines, texts, and accents:</p>

                            <div className="ink-selector-grid">
                                <label className="ink-option-wrapper">
                                    <input type="radio" name="ink-theme" value="charcoal" checked />
                                    <span className="ink-circle" style={{ backgroundColor: "#2b2d42" }}></span>
                                    <span className="ink-label">Classic Charcoal</span>
                                </label>
                                <label className="ink-option-wrapper">
                                    <input type="radio" name="ink-theme" value="navy" />
                                    <span className="ink-circle" style={{ backgroundColor: "#1a365d" }}></span>
                                    <span className="ink-label">Prussian Blue</span>
                                </label>
                                <label className="ink-option-wrapper">
                                    <input type="radio" name="ink-theme" value="sage" />
                                    <span className="ink-circle" style={{ backgroundColor: "#2f4f4f" }}></span>
                                    <span className="ink-label">Sage Forest</span>
                                </label>
                                <label className="ink-option-wrapper">
                                    <input type="radio" name="ink-theme" value="maroon" />
                                    <span className="ink-circle" style={{ backgroundColor: "#5c1d24" }}></span>
                                    <span className="ink-label">Drying Rose</span>
                                </label>
                            </div>
                        </div>

                        <div className="settings-section">
                            <h3 className="settings-section-title">📐 Scale & Margins</h3>
                            <p className="settings-section-desc">Adjust the sizing of paper sheets and typography dimensions:</p>

                            <div className="range-slider-wrapper">
                                <div className="slider-labels">
                                    <span>Compact</span>
                                    <span>Standard</span>
                                    <span>Ultra Cozy</span>
                                </div>
                                <input type="range" className="sketchy-slider" min="1" max="3" value="2" step="1" />
                            </div>
                        </div>

                        <div className="settings-section">
                            <h3 className="settings-section-title">🔖 Layout Rules</h3>
                            <p className="settings-section-desc">Toggle the structural visual guidelines of the notepad:</p>

                            <div className="checkbox-options-list">
                                <label className="cozy-checkbox-wrapper">
                                    <input type="checkbox" className="cozy-checkbox-input" checked />
                                    <span className="custom-checkmark"></span>
                                    <div className="checkbox-label-group">
                                        <span className="checkbox-heading">Show Dotted Grid</span>
                                        <span className="checkbox-subtext">Draws the soft dotted layout matrix across pages.</span>
                                    </div>
                                </label>

                                <label className="cozy-checkbox-wrapper">
                                    <input type="checkbox" className="cozy-checkbox-input" checked />
                                    <span className="custom-checkmark"></span>
                                    <div className="checkbox-label-group">
                                        <span className="checkbox-heading">Simulate Pencil Textures</span>
                                        <span className="checkbox-subtext">Generates tiny paper grain overlays on cards.</span>
                                    </div>
                                </label>

                                <label className="cozy-checkbox-wrapper">
                                    <input type="checkbox" className="cozy-checkbox-input" />
                                    <span className="custom-checkmark"></span>
                                    <div className="checkbox-label-group">
                                        <span className="checkbox-heading">Weekly Ritual Reminders</span>
                                        <span className="checkbox-subtext">Ping the corner margin with reflection reminders.</span>
                                    </div>
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="settings-sticky-actions">
                        <div className="tape-element" style={{ width: "120px", top: "-14px" }}></div>
                        <h4 className="sticky-action-title">Log System Status</h4>
                        <p className="sticky-action-desc">All parameters will lock onto your browser's locally bound inkwell.</p>
                        <div className="sticky-action-buttons">
                            <button type="submit" className="save-settings-btn">💾 Bind Changes</button>
                            <button type="button" className="reset-settings-btn">🗑 Reset Log</button>
                        </div>
                    </div>

                </div>

            </form>

        </div>
    );
}