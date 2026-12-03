// Create a task

import { addtoTask } from "../api/user";
import "../styles/modal.css";
import React, { useState, useEffect } from "react";

const TodoModal = ({ open, task, onClose, addTask }) => {
  const blank = {
    title: "",
    caption: "",
    category: "",
    dueDate: "",
    priority: "Medium",
  };

  function handleSubmit(e) {
    e.preventDefault();
    addTask(form);
    setform(blank);
    onClose();
  }

  const [form, setform] = useState(blank);

  useEffect(() => {
    if (open) {
      setform(task ? { ...blank, ...task } : blank);
    }
  }, [open, task]);

  if (!open) return null;

  return (
    <>
      <div className="popup">
        <div className="modal">
          <h2>{task ? "Edit Task" : "Add New Task"}</h2>

          <form className="modal-form">
            <label>
              Task title
              <input
                type="text"
                placeholder="Task title"
                value={form.title}
                onChange={(e) => setform({ ...form, title: e.target.value })}
              />
            </label>

            <label>
              Caption <small>(optional)</small>
              <textarea
                placeholder="Add some thoughts"
                value={form.caption}
                onChange={(e) => setform({ ...form, caption: e.target.value })}
              />
            </label>

            <div className="modal-option">
              <label>
                Category
                <select
                  value={form.category}
                  onChange={(e) =>
                    setform({ ...form, category: e.target.value })
                  }
                >
                  <option value="">Select a category</option>
                  <option value="Work">Work</option>
                  <option value="Personal">Personal</option>
                </select>
              </label>

              <label>
                Priority
                <select
                  value={form.priority}
                  onChange={(e) =>
                    setform({ ...form, priority: e.target.value })
                  }
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </label>
            </div>

            <label>
              Due Date
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setform({ ...form, dueDate: e.target.value })}
              />
            </label>
          </form>
          <div className="modal-btn">
            <button
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                onClose();
              }}
            >
              Cancel
            </button>

            <input
              className="modal-inpt"
              type="button"
              value={task ? "Save changes" : "Save Task"}
              onClick={(e) => {
                handleSubmit(e);
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default TodoModal;
