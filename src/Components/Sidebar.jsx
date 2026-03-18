import React, { useState } from "react";
const div = "bg-black  text-white h-screen w-68 p-2  rounded-lg";
const buttonClass =
  "bg-white/10 p-2 rounded-md text-white  hover:bg-white/20 px-4 ml-4 ";
const p = "mt-4 text-white";

function Sidebar({
  handleUserAddingNewProject,
  allProjects,
  handleProjectClicked,
}) {
  return (
    <div className={div}>
      <div className="p-11">
        <h1>Your projects</h1>
        <button className={buttonClass} onClick={handleUserAddingNewProject}>
          + Add project
        </button>
      </div>
      <div className={p}>
        {allProjects.length > 0 ? (
          allProjects.map((project) => {
            return (
              <button
                key={project.id}
                className="  w-full  hover:bg-white/10 h-10 rounded-md"
                onClick={() => handleProjectClicked(project.id)}
              >
                {project.title}
              </button>
            );
          })
        ) : (
          <p className="text-center">No projects added yet...</p>
        )}
      </div>
    </div>
  );
}

export default Sidebar;
