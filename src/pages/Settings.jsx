export default function Settings() {
    return (
        <div class="settings-page">

            <header class="settings-page-header">
                <div class="settings-meta">
                    <h2 class="settings-title">Journal Setup</h2>
                    <p class="settings-subtitle">Tune your analog configuration and layout parameters</p>
                </div>
            </header>

            <form class="settings-form" onsubmit="event.preventDefault();">

                <div class="settings-layout">

                    <div class="settings-main-card">
                        <div class="settings-section">
                            <h3 class="settings-section-title">🖋️ Inkwell Selection</h3>
                            <p class="settings-section-desc">Choose the ink color family used for lines, texts, and accents:</p>

                            <div class="ink-selector-grid">
                                <label class="ink-option-wrapper">
                                    <input type="radio" name="ink-theme" value="charcoal" checked />
                                    <span class="ink-circle" style={{ backgroundColor: "#2b2d42" }}></span>
                                    <span class="ink-label">Classic Charcoal</span>
                                </label>
                                <label class="ink-option-wrapper">
                                    <input type="radio" name="ink-theme" value="navy" />
                                    <span class="ink-circle" style={{ backgroundColor: "#1a365d" }}></span>
                                    <span class="ink-label">Prussian Blue</span>
                                </label>
                                <label class="ink-option-wrapper">
                                    <input type="radio" name="ink-theme" value="sage" />
                                    <span class="ink-circle" style={{ backgroundColor: "#2f4f4f" }}></span>
                                    <span class="ink-label">Sage Forest</span>
                                </label>
                                <label class="ink-option-wrapper">
                                    <input type="radio" name="ink-theme" value="maroon" />
                                    <span class="ink-circle" style={{ backgroundColor: "#5c1d24" }}></span>
                                    <span class="ink-label">Drying Rose</span>
                                </label>
                            </div>
                        </div>

                        <div class="settings-section">
                            <h3 class="settings-section-title">📐 Scale & Margins</h3>
                            <p class="settings-section-desc">Adjust the sizing of paper sheets and typography dimensions:</p>

                            <div class="range-slider-wrapper">
                                <div class="slider-labels">
                                    <span>Compact</span>
                                    <span>Standard</span>
                                    <span>Ultra Cozy</span>
                                </div>
                                <input type="range" class="sketchy-slider" min="1" max="3" value="2" step="1" />
                            </div>
                        </div>

                        <div class="settings-section">
                            <h3 class="settings-section-title">🔖 Layout Rules</h3>
                            <p class="settings-section-desc">Toggle the structural visual guidelines of the notepad:</p>

                            <div class="checkbox-options-list">
                                <label class="cozy-checkbox-wrapper">
                                    <input type="checkbox" class="cozy-checkbox-input" checked />
                                    <span class="custom-checkmark"></span>
                                    <div class="checkbox-label-group">
                                        <span class="checkbox-heading">Show Dotted Grid</span>
                                        <span class="checkbox-subtext">Draws the soft dotted layout matrix across pages.</span>
                                    </div>
                                </label>

                                <label class="cozy-checkbox-wrapper">
                                    <input type="checkbox" class="cozy-checkbox-input" checked />
                                    <span class="custom-checkmark"></span>
                                    <div class="checkbox-label-group">
                                        <span class="checkbox-heading">Simulate Pencil Textures</span>
                                        <span class="checkbox-subtext">Generates tiny paper grain overlays on cards.</span>
                                    </div>
                                </label>

                                <label class="cozy-checkbox-wrapper">
                                    <input type="checkbox" class="cozy-checkbox-input" />
                                    <span class="custom-checkmark"></span>
                                    <div class="checkbox-label-group">
                                        <span class="checkbox-heading">Weekly Ritual Reminders</span>
                                        <span class="checkbox-subtext">Ping the corner margin with reflection reminders.</span>
                                    </div>
                                </label>
                            </div>
                        </div>
                    </div>

                    <div class="settings-sticky-actions">
                        <div class="tape-element" style={{ width: "120px", top: "-14px" }}></div>
                        <h4 class="sticky-action-title">Log System Status</h4>
                        <p class="sticky-action-desc">All parameters will lock onto your browser's locally bound inkwell.</p>
                        <div class="sticky-action-buttons">
                            <button type="submit" class="save-settings-btn">💾 Bind Changes</button>
                            <button type="button" class="reset-settings-btn">🗑 Reset Log</button>
                        </div>
                    </div>

                </div>

            </form>

        </div>
    );
}