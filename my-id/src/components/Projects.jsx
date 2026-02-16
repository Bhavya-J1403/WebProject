const Projects = () => {
  const projects = [
    {
      name: "Portfolio Website",
      description: "Personal portfolio website built with React and Vite.",
      link: "#",
    },
    {
      name: "EV Plugshare App",
      description: "Full Stack application for EV charging station management.",
      link: "#",
    },
    {
      name: "Blog Platform",
      description: "A blog platform built with React and Node.js.",
      link: "#",
    },
  ];

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="projects">
        {projects.map((project, idx) => (
          <div key={idx} className="project-card">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noreferrer">
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
