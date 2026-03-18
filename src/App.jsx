import react, { useEffect, useState } from "react";
import Sidebar from "./Components/Sidebar";
import Main from "./Components/Main";
import AddNewProject from "./Components/AddNewProject";
import Project from "./Components/Project";

function App() {
  let [project, setProject] = useState({
    id: "",
    title: "",
    description: "",
    date: "",
    tasks: [],
  });
  const [allProjects, setAllProjects] = useState([]);
  const [userAddingNewProject, setUserAddingNewProject] = useState(false);
  const [userClickedProject, setUserClickedProject] = useState(null);
  let projectToShow;

  function handleProjectClicked(project) {
    setUserClickedProject(project);

    setUserAddingNewProject(false);
  }

  function handleUserAddingNewProject() {
    setUserAddingNewProject((state) => !state);
  }

  useEffect(() => console.log(allProjects), [allProjects]);
  return (
    <section className="flex ">
      <Sidebar
        handleUserAddingNewProject={handleUserAddingNewProject}
        allProjects={allProjects}
        handleProjectClicked={handleProjectClicked}
      />
      <Main
        handleUserAddingNewProject={handleUserAddingNewProject}
        userAddingNewProject={userAddingNewProject}
        allProjects={allProjects}
        setAllProjects={setAllProjects}
        userClickedProject={userClickedProject}
        project={project}
        setProject={setProject}
        setUserClickedProject={setUserClickedProject}
        setUserAddingNewProject={setUserAddingNewProject}
      />
    </section>
  );
}

export default App;
