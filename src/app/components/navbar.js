"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar({ sticky = true }) {
    const pathname = usePathname();
    const [theme, setTheme] = useState(null);

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme) {
            document.documentElement.dataset.theme = savedTheme;
            setTheme(savedTheme);
            return;
        }

        const systemTheme = window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches
            ? "dark"
            : "light";

        document.documentElement.dataset.theme = systemTheme;
        setTheme(systemTheme);
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === "dark" ? "light" : "dark";

        document.documentElement.dataset.theme = newTheme;
        localStorage.setItem("theme", newTheme);
        setTheme(newTheme);
    };

    return (
        <nav className={`navbar ${sticky ? "" : "navbar-static"}`}>
            <Link
                href="/"
                className={pathname === "/" ? "active" : ""}
            >
                about
            </Link>

            <Link
                href="/projects"
                className={pathname.startsWith("/projects") ? "active" : ""}
            >
                projects
            </Link>
            
            <span className="separator"></span>

            <button
                id="theme-toggle"
                onClick={toggleTheme}
                aria-label={
                    theme === "dark"
                        ? "Switch to light mode"
                        : "Switch to dark mode"
                }
            >
                {theme === "dark" ? "☀️" : "🌙"}
            </button>
        </nav>
    );
}
