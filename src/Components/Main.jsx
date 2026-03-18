import { useState } from "react";
import no_project_image from "../assets/no-projects.png";
import AddNewProject from "./AddNewProject";
import Project from "./Project.jsx";

const image = "h-44 absolute top-[200px] lg:left-[400px] left-[180px] ";
const button =
  "absolute top-[450px] lg:left-[450px] bg-yellow-950 p-2 px-4 text-white hover:bg-yellow-900 rounded-lg  left-[200px] ";
const p = "absolute top-[400px] lg:left-[380px] left-[150px] ";

function Main({
  handleUserAddingNewProject,
  userAddingNewProject,
  setAllProjects,
  userClickedProject,
  project,
  setProject,
  allProjects,
  setUserClickedProject,
  setUserAddingNewProject
}) {
  const projectToShow = allProjects.find((item) => item.id === userClickedProject);

  return (
    <div className=" flex-1 flex-col relative mb-8">
      {userAddingNewProject ? (
        <AddNewProject
          setAllProjects={setAllProjects}
          handleCancel={handleUserAddingNewProject}
          project={project}
          setProject={setProject}
        setUserClickedProject={setUserClickedProject}
        setUserAddingNewProject={setUserAddingNewProject}

        />
      ) : userClickedProject ? (
        <Project
          userClickedProject={userClickedProject}
          setUserClickedProject={setUserClickedProject}
          project={projectToShow}
          setProject={setProject}
          allProjects={allProjects}
          setAllProjects={setAllProjects}
               setUserAddingNewProject={setUserAddingNewProject}
        />
      ) : (
        <div>
          <img src={no_project_image} className={image} />
          <p className={p}>Select a project or Create a new one</p>
          <button className={button} onClick={handleUserAddingNewProject}>
            Create project
          </button>
        </div>
      )}
    </div>
  );
}

export default Main;
