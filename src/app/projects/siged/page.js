import Navbar from "../../components/navbar";

export default function Siged() {
    return (
        <>
            <Navbar />

            <main className="project-page">
                <header className="project-header">
                    <h1 translate="no">Siged</h1>

                    <p className="project-meta">
                        2026. web · full-stack
                    </p>

                    <p className="project-intro">
                        A web platform designed to simplify departmental
                        management and centralize the financial operations
                        of an educational center.
                    </p>
                </header>

                <div className="project-main-image with-border">
                    <img
                        src="/projects/siged_screen.png"
                        alt="Siged dashboard"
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
                                Managing departmental budgets and expenses
                                through spreadsheets or manual processes
                                can make it difficult to keep track of
                                resources, purchases and financial records.
                            </p>

                            <p>
                                Siged was created to bring these processes
                                together in one place, making financial
                                management more organized, accessible
                                and efficient.
                            </p>
                        </div>
                    </article>

                    <article className="story-section">
                        <div className="story-text">
                            <span className="section-number">
                                02.
                            </span>

                            <h2>the solution</h2>

                            <p>
                                Siged is a departmental management platform
                                that centralizes budgets, investments,
                                purchase orders, invoices, inventory
                                and suppliers.
                            </p>

                            <p>
                                Each user has access to the information
                                and actions assigned to their role
                                and department, creating a more structured
                                way to manage resources.
                            </p>
                        </div>
                    </article>

                    <article className="story-section">
                        <div className="story-text">
                            <span className="section-number">
                                03.
                            </span>

                            <h2>the interface</h2>

                            <p>
                                The interface was designed to make
                                financial information easy to understand
                                and everyday tasks simple to complete.
                            </p>

                            <p>
                                From departmental summaries to purchase
                                orders and inventory, the different
                                sections follow a consistent visual
                                language focused on clarity and usability.
                            </p>
                        </div>
                    </article>

                    <article className="story-section">
                        <div className="story-text">
                            <span className="section-number">
                                04.
                            </span>

                            <h2>the development</h2>

                            <p>
                                The project involved designing and developing the 
                                frontend, backend and database, bringing the 
                                different parts of the application together.
                            </p>

                            <p>
                                The system includes authentication,
                                role-based permissions, data validation
                                and a REST API to manage the different
                                operations.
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
                                The result is a functional web application
                                that brings the main financial processes
                                of an educational center into a single
                                platform.
                            </p>

                            <p>
                                The project was developed as my final project 
                                in Multiplatform Application Development.
                            </p>
                        </div>
                    </article>
                </section>
            </main>
        </>
    );
}
