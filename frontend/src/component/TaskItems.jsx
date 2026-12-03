import React, { useId } from "react";
// import { useState } from "react";

import { FaPen } from "react-icons/fa";
import { FaRegTrashAlt } from "react-icons/fa";

const Taskitems = ({ task = [], onEdit, onDelete, onToggle }) => {
  console.log(task, "task data(taskitems)");
  return (
    <div className="Task-items">
      {task.map((item, index) => {
        return (
          <TaskItem
            key={item._id }
            tasks={item}
            onEdit={() => {
              onEdit(item, index);
            }}
            onDelete={() => {
              onDelete(item);
            }}
            onToggle={onToggle}
          />
        );
      })}
    </div>
  );
};

const TaskItem = ({ tasks, onEdit, onDelete, onToggle }) => {
  // const [done, setdone] = useState(false);

  const done = Boolean(tasks.completed);
  const checkboxID = useId();
  return (
    <>
      <div className="all-todos">
        <div className="checkbox-wrapper-12">
          <div className="cbx">
            <input
              type="checkbox"
              checked={done}
              id={checkboxID}
              onChange={(event) => onToggle(tasks, event.target.checked)}
            />
            <label htmlFor={checkboxID}></label>
            <svg fill="none" viewBox="0 0 15 14" height="14" width="15">
              <path d="M2 8.36364L6.23077 12L13 2"></path>
            </svg>
          </div>

          <svg version="1.1" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="goo-12">
                <feGaussianBlur
                  result="blur"
                  stdDeviation="4"
                  in="SourceGraphic"
                ></feGaussianBlur>
                <feColorMatrix
                  result="goo-12"
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -7"
                  mode="matrix"
                  in="blur"
                ></feColorMatrix>
                <feBlend in2="goo-12" in="SourceGraphic"></feBlend>
              </filter>
            </defs>
          </svg>
        </div>

        <div className="info">
          <div className="abc">
            <div className={`todo-title ${done ? "completed" : ""}`}>
              <h3>{tasks.title}</h3>
              <p>{tasks.caption}</p>
            </div>

            <div className="xyz">
              <small>{tasks.category}</small>
              <small>{tasks.priority}</small>
              <small>{tasks.dueDate}</small>
            </div>
          </div>
          <div className="btn-section">
            <button className="btn pen-btn" onClick={onEdit}>
              <FaPen />
            </button>
            <button
              className="btn delete-btn"
              onClick={() => {
                onDelete();
                console.log("Delete clicked:", tasks);
              }}
            >
              <FaRegTrashAlt />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Taskitems;
