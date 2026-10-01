"use client";

import { useEffect } from "react";
import Navbar from "./components/navbar";

export default function About() {
    useEffect(() => {
        const interactiveWord = document.querySelector(".interactive-word");
        const interactiveText = document.querySelector("#interactive-text");

        const defaultText =
            "and the relationship between design and development.";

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
                    <span>20. front-end dev.</span>
                    <span>based in zgz, spain</span>
                </p>

                <div className="about-interactive">
                    <p>
                        I'm interested in{" "}
                        <span className="interactive-word">ui/ux</span>{" "}
                        <span id="interactive-text">
                            and the relationship between design and development.
                        </span>
                    </p>
                </div>

                <p>
                    I enjoy turning complex ideas into clear, intuitive
                    experiences and paying attention to the small details.
                    I like figuring things out, experimenting with ideas,
                    and finding simple ways to make something work better.
                </p>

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
