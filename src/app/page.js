"use client";

import { useEffect } from "react";
import Navbar from "./components/navbar";

export default function About() {
    useEffect(() => {
        const interactiveWord = document.querySelector(".interactive-word");
        const interactiveText = document.querySelector("#interactive-text");

        const defaultText =
            "and how design and development come together.";

        const hoverText =
            "and how people interact with digital interfaces.";

        let isAlternative = false;

        function showText(text) {
            interactiveText.innerHTML = "";

            text.split(" ").forEach((word, index) => {
                const span = document.createElement("span");

                span.className = "word";
                span.textContent = word + " ";
                span.style.animationDelay = `${index * 0.04}s`;

                interactiveText.appendChild(span);
            });
        }

        function setAlternativeText() {
            isAlternative = true;
            showText(hoverText);
        }

        function setDefaultText() {
            isAlternative = false;
            showText(defaultText);
        }

        if (window.matchMedia("(hover: hover)").matches) {
            interactiveWord.addEventListener("mouseenter", setAlternativeText);
            interactiveWord.addEventListener("mouseleave", setDefaultText);
        } else {
            interactiveWord.addEventListener("click", () => {
                if (isAlternative) {
                    setDefaultText();
                } else {
                    setAlternativeText();
                }
            });
        }

        return () => {
            interactiveWord.removeEventListener(
                "mouseenter",
                setAlternativeText
            );

            interactiveWord.removeEventListener(
                "mouseleave",
                setDefaultText
            );
        };
    }, []);

    return (
        <>
            <Navbar />

            <main className="about">
                <img
                    src="/avatar.jpg"
                    alt="Cris"
                    className="avatar"
                />

                <h1>Cris</h1>

                <p className="intro">
                    <span>20. full-stack dev.</span>
                    <span>based in zgz, spain</span>
                </p>

                <div className="about-interactive">
                    <p>
                        i'm interested in{" "}
                        <span className="interactive-word">ui/ux</span>{" "}
                        <span id="interactive-text">
                            and how design and development come together.
                        </span>
                    </p>
                </div>

                <p>
                    i enjoy building web applications, from designing intuitive
                    interfaces to developing the systems behind them. currently,
                    i work on web-based SCADA applications for energy systems,
                    integrating industrial data for real-time monitoring and management.
                </p>

                <section className="experience">
                    <p className="experience-title">experience</p>

                    <div className="experience-list">
                        <div className="experience-item">
                            <div className="experience-info">
                                <span className="experience-company">Chemik</span>
                                <span className="experience-role">Full Stack Developer</span>
                            </div>
                            <span className="experience-date">2026 – present</span>
                        </div>

                        <div className="experience-item">
                            <div className="experience-info">
                                <span className="experience-company">AWS</span>
                                <span className="experience-role">Data Center Technician</span>
                            </div>
                            <span className="experience-date">2025</span>
                        </div>
                    </div>
                </section>

                <div className="messages">
                    <p className="message message1">
                        hi! how can i reach you?
                    </p>

                    <p className="message message2">
                        you can find me here :)
                        <br />

                        <a
                            href="https://www.linkedin.com/in/cristinasevi/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            linkedin
                        </a>

                        {" · "}

                        <a
                            href="https://github.com/cristinasevi"
                            target="_blank"
                            rel="noreferrer"
                        >
                            github
                        </a>

                        {" · "}

                        <a href="mailto:cristina.csevi@gmail.com">
                            <span className="email-full">
                                cristina.csevi@gmail.com
                            </span>

                            <span className="email-short">
                                email
                            </span>
                        </a>
                    </p>
                </div>
            </main>
        </>
    );
}
