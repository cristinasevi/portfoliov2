import Navbar from "../../components/navbar";

export default function GreenStep() {

    return (

        <>

            <Navbar sticky={false} />

            <main className="project-page">
                <header className="project-header">
                    <h1 translate="no">GreenStep</h1>

                    <p className="project-meta">
                        2025. ui/ux · wireframe · prototype
                    </p>

                    <p className="project-intro">
                        A mobile experience designed to encourage more
                        sustainable ways of moving around the city.
                    </p>
                </header>

                <div className="project-main-image">
                    <img
                        src="/projects/greenstep.png"
                        alt="GreenStep"
                    />
                </div>

                <section className="project-story">
                    <article className="story-section">
                        <div className="story-text">
                            <span className="section-number">
                                01.
                            </span>

                            <h2>the challenge</h2>

                            <p>
                                GreenStep was developed during The Wave, a 24-hour 
                                hackathon built around a challenge from ECODES: 
                                encouraging more sustainable mobility habits.
                            </p>

                            <p>
                                The challenge was to create a simple and engaging 
                                way to motivate people to choose greener ways of 
                                getting around.
                            </p>
                        </div>
                    </article>

                    <article className="story-section">
                        <div className="story-text">
                            <span className="section-number">
                                02.
                            </span>

                            <h2>the concept</h2>

                            <p>
                                GreenStep turns everyday journeys into a way to 
                                make more sustainable choices.
                            </p>

                            <p>
                                The app tracks how users travel, calculates their 
                                carbon footprint and rewards greener options such 
                                as walking, cycling or using public transport with 
                                eco-points.
                            </p>

                            <p>
                                These points can then be exchanged for rewards 
                                such as bike and e-scooter rentals.
                            </p>
                        </div>
                    </article>

                    <article className="story-section">
                        <div className="story-text">
                            <span className="section-number">
                                03.
                            </span>

                            <h2>the design</h2>

                            <p>
                                We started by designing the experience in Figma, 
                                defining the main user flows and creating the 
                                interface for the app.
                            </p>

                            <p>
                                Working within the limited time of the hackathon, 
                                we focused on keeping the experience simple, clear 
                                and easy to navigate.
                            </p>
                        </div>
                    </article>

                    <div className="project-gallery">
                        <img
                            src="/projects/greenstep_screens.png"
                            alt="GreenStep interface"
                        />
                    </div>

                    <article className="story-section">
                        <div className="story-text">
                            <span className="section-number">
                                04.
                            </span>

                            <h2>from prototype to app</h2>

                            <p>
                                Once the prototype was ready, it was developed as 
                                a mobile application using React Native.
                            </p>

                            <p>
                                The final app brought the different parts of the 
                                experience together, from tracking journeys and 
                                managing vehicles to monitoring carbon footprint 
                                and collecting eco-points.
                            </p>
                        </div>
                    </article>

                    <article className="story-section">
                        <div className="story-text">
                            <span className="section-number">
                                05.
                            </span>

                            <h2>the result</h2>

                            <p>
                                After 24 hours, we presented GreenStep as our 
                                final solution and were awarded second place at 
                                The Wave Hackathon.
                            </p>
                        </div>
                    </article>
                </section>
            </main>
        </>
    );
}
