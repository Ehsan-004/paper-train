import { Link, NavLink, Outlet } from "react-router";

export default function MainLayout() {
    return (
        <>
            <div className="desk-container">

                <div className="journal-notebook">

                    <div className="notebook-spine">
                        <span className="ring"></span>
                        <span className="ring"></span>
                        <span className="ring"></span>
                        <span className="ring"></span>
                        <span className="ring"></span>
                        <span className="ring"></span>
                    </div>

                    <aside className="journal-sidebar">
                        <div className="brand-section">
                            <h1 className="brand-title">cozy.log</h1>
                            <p className="brand-subtitle">bullet journal planner</p>
                        </div>

                        <nav className="journal-tabs">
                            <NavLink
                                to="/"
                                className={({ isActive }) =>
                                    `nav-tab ${isActive ? "active" : ""}`
                                }
                                data-target="home">
                                <span className="tab-index">01.</span> Index
                            </NavLink>

                            <NavLink
                                to="/tasks"
                                className={({ isActive }) =>
                                    `nav-tab ${isActive ? "active" : ""}`
                                }
                                data-target="tasks">
                                <span className="tab-index">02.</span> Daily Log
                            </NavLink>

                            <NavLink
                                to="/statistics"
                                className={({ isActive }) =>
                                    `nav-tab ${isActive ? "active" : ""}`
                                }
                                data-target="statistics">
                                <span className="tab-index">03.</span> Analytics
                            </NavLink>

                            <NavLink to="/about"
                                className={({ isActive }) =>
                                    `nav-tab ${isActive ? "active" : ""}`
                                }
                                data-target="about">
                                <span className="tab-index">04.</span> About
                            </NavLink>

                            <NavLink
                                to="/settings"
                                className={({ isActive }) =>
                                    `nav-tab ${isActive ? "active" : ""}`
                                }
                                data-target="settings">
                                <span className="tab-index">05.</span> Setup
                            </NavLink>
                        </nav>

                        <div className="sidebar-decor">
                            <span className="decor-stamp">☕ Keep going</span>
                        </div>
                    </aside>

                    <div className="journal-main-page">
                        <div className="paper-texture"></div>
                        <div className="dotted-grid"></div>

                        <main id="page-container" className="page-content-wrapper">
                            <Outlet />
                        </main>
                    </div>

                </div>
            </div>


        </>

    );
}