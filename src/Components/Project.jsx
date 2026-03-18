import React, { useState } from "react";

function Project({
  userClickedProject,
  allProjects,
  setAllProjects,
  project,
  setUserAddingNewProject,
  setUserClickedProject,
}) {
  const [task, setTask] = useState("");
  // const project = allProjects.find((item) => item.id === userClickedProject);

  console.log(project);

  function addTask(value) {
    setTask(value);
  }

  function updateTasks() {
    setAllProjects((Previousprojects) =>
      Previousprojects.map((project) => {
        return project.id === userClickedProject
          ? {
              ...project,
              tasks: [...project.tasks, task],
            }
          : project;
      }),
    );

    setTask("");
  }

  function handleDelete(projectId) {
    setAllProjects((previousProjects) =>
      previousProjects.filter((project) => project.id !== projectId),
    );

    setUserClickedProject(false);
  }

  function handleClear(taskToDelete) {
    setAllProjects((previousProjects) =>
      previousProjects.map((project) =>
        project.id === userClickedProject
          ? {
              ...project,
              tasks: project.tasks.filter((item) => item != taskToDelete),
            }
          : project,
      ),
    );
  }

  // if (!project || !userClickedProject) return <p>No project found</p>;
  return (
    <div className="p-8  h-full">
      <span className="flex justify-between">
        <h2 className="text-5xl mt-16 text-gray-700 font-semibold">
          {project.title}
        </h2>{" "}
        <button onClick={() => handleDelete(project.id)}>Delete</button>{" "}
      </span>
      <p className="text-md text-gray-500 mt-2 ">{project.date}</p>
      <p className="text-gray-800 mt-3">{project.description}</p>
      <hr className=" h-0.5 bg-gray-200 rounded-md mt-5 " />
      <h2 className="text-3xl text-gray-900 font-semibold mt-3">Tasks</h2>
      <input
        type="text"
        className="bg-black/10 rounded mt-5 h-8 px-2"
        value={task}
        onChange={(e) => addTask(e.target.value)}
      />{" "}
      <button
        className="p-2 px-4  bg-black text-white hover:bg-black/50 hover:text-black rounded-lg ml-5 text-sm"
        onClick={updateTasks}
      >
        Add task
      </button>
      {project.tasks.length > 0 &&
        project.tasks.map((task) => {
          return (
            <div key={task} className="flex justify-between p-5 ">
              <span key={task}>{task}</span>
              <button
                className="bg-red-700 text-white rounded-lg p-1 px-4"
                onClick={() => handleClear(task)}
              >
                Clear
              </button>
            </div>
          );
        })}
    </div>
  );
}

export default Project;
