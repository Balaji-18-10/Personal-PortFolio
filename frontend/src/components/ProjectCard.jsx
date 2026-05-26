function ProjectCard({ project }) {
  return (
    <div className="card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="card-buttons">
        <button>GitHub</button>
        <button>Live Demo</button>
      </div>
    </div>
  );
}

export default ProjectCard;