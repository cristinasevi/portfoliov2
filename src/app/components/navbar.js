"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { House, Moon, Sun } from "lucide-react";

export default function Navbar() {
    const pathname = usePathname();
    const [theme, setTheme] = useState(null);

    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");

        const currentTheme =
            savedTheme ||
            (window.matchMedia("(prefers-color-scheme: dark)").matches
                ? "dark"
                : "light");

        document.documentElement.dataset.theme = currentTheme;
        setTheme(currentTheme);
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === "dark" ? "light" : "dark";

        document.documentElement.dataset.theme = newTheme;
        localStorage.setItem("theme", newTheme);
        setTheme(newTheme);
    };

    return (
        <nav className="navbar">
            <Link
                href="/"
                className="navbar-home"
                aria-label="Home"
                title="Home"
            >
                <House size={18} strokeWidth={1.8} />
            </Link>

            <Link
                href="/projects"
                className={pathname.startsWith("/projects") ? "active" : ""}
            >
                projects
            </Link>

            <span className="separator" />

            <button
                onClick={toggleTheme}
                aria-label={
                    theme === "dark"
                        ? "Switch to light mode"
                        : "Switch to dark mode"
                }
                title={
                    theme === "dark"
                        ? "Switch to light mode"
                        : "Switch to dark mode"
                }
            >
                {theme === "dark" ? (
                    <Sun size={17} strokeWidth={1.8} />
                ) : (
                    <Moon size={17} strokeWidth={1.8} />
                )}
            </button>
        </nav>
    );
}
