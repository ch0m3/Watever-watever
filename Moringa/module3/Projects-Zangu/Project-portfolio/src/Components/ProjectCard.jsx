 export const ProjectCard = ({ project, onDelete })=> {
  return (
    <div className="project-card">
      <div className="icon">✕</div>

      <div className="project-info">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>

      <button
        className="delete-btn"
        onClick={() => onDelete(project.id)}
      >
        Delete
      </button>
    </div>
  );
}


