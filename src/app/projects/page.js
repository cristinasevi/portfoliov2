import Link from "next/link";
import Navbar from "../components/navbar";

const projects = [
    {
        name: "GreenStep",
        slug: "greenstep",
        image: "/projects/greenstep.png",
    },
    {
        name: "Siged",
        slug: "siged",
        image: "/projects/siged.png",
    },
    // {
    //     name: "Offgrid",
    //     slug: "",
    //     image: "/projects/offgrid.png",
    // },
];

export default function Projects() {
    return (
        <>
            <Navbar />

            <main className="projects">
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <Link
                            href={`/projects/${project.slug}`}
                            className="project"
                            key={project.name}
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            <img
                                src={project.image}
                                alt={project.name}
                            />

                            <div className="project-info">
                                <span className="project-number">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <h2 translate="no">{project.name}</h2>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>
        </>
    );
}
