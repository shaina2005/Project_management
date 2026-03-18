import React, { useEffect, useState } from "react";
import Input from "./Input.jsx";

const button = " p-2 px-4 rounded-lg text-white ";
function AddNewProject({
  allProjects,
  setAllProjects,
  handleCancel,
  project,
  setProject,
}) {
  const [validationFailed, setValidationFailed] = useState(false);

  function handleInputChange(identifier, newvalue) {
    setProject((previousData) => {
      return {
        ...previousData,
        [identifier]: newvalue,
      };
    });
  }

  function handleSavingProject() {
    if (!project.title.langth > 0 && !project.description.langth > 0 && !date) {
      setValidationFailed(false);
    }

    const newProject = {
      ...project,
      id: crypto.randomUUID(),
    };
    setAllProjects((previousProjects) => {
      return [...previousProjects, newProject];
    });

    setProject((previousProject) => {
      return {
        id: "",
        title: "",
        description: "",
        date: "",
        tasks: [],
      };
    });
  }

  return (
    <div className="flex-1 relative p-10">
      {validationFailed && <p className="text-xl text-red-800" >All fields are required</p>}
      <div className="flex justify-end gap-4 mt-32">
        <button
          className={`${button}  text-black px-8 hover:bg-gray-100 hover:border border-gray-100`}
          onClick={handleCancel}
        >
          Cancel
        </button>
        <button
          className={`${button} px-8  bg-black  text-white  hover:bg-gray-600 hover:text-white `}
          onClick={handleSavingProject}
        >
          Save
        </button>
      </div>

      <Input
        label="Title"
        type="text"
        value={project.title}
        onChange={(e) => handleInputChange("title", e.target.value)}
        name="title"
      />
      <Input
        label="Description"
        type="textarea"
        rows={5}
        cols={15}
        value={project.description}
        onChange={(e) => handleInputChange("description", e.target.value)}
        name="description"
      />
      <Input
        label="Due Date"
        type="date"
        value={project.date}
        onChange={(e) => handleInputChange("date", e.target.value)}
        name="date"
      />
    </div>
  );
}

export default AddNewProject;
