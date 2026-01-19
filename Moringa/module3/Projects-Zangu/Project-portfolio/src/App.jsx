import './App.css'
import { useState } from "react";
import { Header } from './Components/Header'
import { AddProjectForm } from './Components/AddProject'
import { ProjectList } from './Components/ProjectList';
import { SearchBar } from './Components/Searchbar';

export default function App() {

const [projects, setProjects] = useState([]);
const [searchTerm, setSearchTerm] = useState("");

  function addProject(newProject) {
    setProjects([...projects, newProject]);
  }

  function deleteProject(id) {
    setProjects(projects.filter(project => project.id !== id));
  }

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase())
  );


  return (
    <>
    
      <div className='container'>
        <Header/>
        <AddProjectForm onAddProject={addProject} />
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <ProjectList projects={filteredProjects} onDelete={deleteProject} />
       
      </div>
      
      
      
    </>
  )
}


