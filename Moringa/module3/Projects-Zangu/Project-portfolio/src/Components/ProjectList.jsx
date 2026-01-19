import {ProjectCard} from "./ProjectCard";

export const ProjectList=({ projects, onDelete })=> {
  return (
    <div className="card">
      {projects.length === 0 && <p>No projects found.</p>}

      {projects.map(project => (
        <ProjectCard
          key={project.id}
          project={project}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}


