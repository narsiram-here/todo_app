import React, { useState, useEffect } from "react";

import "../styles/dashboard.css";

import Gridcard from "./GridCards.jsx";
import { IoIosAdd } from "react-icons/io";
import { FiClock } from "react-icons/fi";
import { LuCheckCheck } from "react-icons/lu";
import { LuListTodo } from "react-icons/lu";
import { FaRegTrashAlt } from "react-icons/fa";

import Taskmodal from "./Modal.jsx";
import Taskitems from "./TaskItems.jsx";
import { addtoTask, updateTodo, getTodos, deleteTodo } from "../api/user.js";

const Dashboard = ({ notify }) => {
  const [open, setOpen] = useState(false);
  const [selectedTask, setselectedtask] = useState();
  const [activeFilter, setActiveFilter] = useState("all");
  const [tasks, setTasks] = useState([]);
  const [taskTodelete, setTaskToDelete] = useState(null);

  const filteredTask = tasks.filter((task) => {
    if (activeFilter === "pending") return !task.completed;
    if (activeFilter === "completed") return task.completed;
    return true;
  });

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;

  // save to local
  useEffect(() => {
    getTodos()
      .then((savedTasks) => setTasks(savedTasks))
      .catch((error) => console.error("Todos load nahi hue:", error));
  }, []);

  function addTask(newTask) {
    setTasks((prevTasks) => [...prevTasks, newTask]);
  }

  function openEdit(task, index) {
    setselectedtask({ task, index });
    setOpen(true);
  }

  async function saveTask(updatedTask) {
    try {
      if (selectedTask) {
        const savedTask = await updateTodo(selectedTask.task._id, updatedTask);

        setTasks((currentTasks) =>
          currentTasks.map((task) =>
            task._id === savedTask._id ? savedTask : task,
          ),
        );
      } else {
        const savedTask = await addtoTask(updatedTask);
        setTasks((currentTasks) => [savedTask, ...currentTasks]);
      }

      setselectedtask(null);
      setOpen(false);
      notify?.(selectedTask ? "Todo updated successfully" : "Todo created successfully");
      return true;
    } catch (error) {
      console.error("Failed to save task:", error);
      notify?.(error.message || "Failed to save todo", "error");
      return false;
    }
  }

  async function handleToggle(task, completed) {
    if (!task._id) {
      console.error("Todo ki MongoDB _id missing hai:", task);
      return;
    }

    try {
      const updatedTodo = await updateTodo(task._id, {
        ...task,
        completed,
      });

      setTasks((currentTasks) =>
        currentTasks.map((item) =>
          item._id === updatedTodo._id ? updatedTodo : item,
        ),
      );
    } catch (error) {
      console.error("Todo status update failed:", error);
    }
  }

  async function confirmDeleteTask() {
    if (!taskTodelete) return;

    try {
      await deleteTodo(taskTodelete._id);
      setTasks((currentTasks) =>
        currentTasks.filter((task) => task._id !== taskTodelete._id),
      );
      setTaskToDelete(null);
    } catch (error) {
      console.error("Todo delete failed:", error);
    }
  }

  return (
    <>
      <div className="dashboard">
        <section className="intro">
          <div>
            <h2>Make Your plan !</h2>
            <p>Stay intentional, one task at a time.</p>
          </div>

          <button className="add-btn" onClick={() => setOpen(true)}>
            <IoIosAdd size={30} color="white" /> Add new task
          </button>
        </section>

        <section className="grid">
          <Gridcard
            icon={<LuListTodo size={30} color="purple" />}
            color="purple"
            title="Total task"
            head={tasks.length}
            des="focus on goal"
          />
          <Gridcard
            icon={<LuCheckCheck size={30} color="green" />}
            color="green"
            title="Completed"
            head={completedCount}
            des="on going!"
          />
          <Gridcard
            icon={<FiClock size={25} color="rgb(0, 119, 255)" />}
            title="still pending"
            color="blue"
            head={pendingCount}
            des="do it!"
          />
        </section>

        <section className="task-panel">
          <div className="panel-header">
            <div>
              <h2>All task </h2>
              <p>next things</p>
            </div>
            <span>todos</span>
          </div>

          <div className="task-panel-btn">
            <button
              className={`panel-btn ${activeFilter === "all" ? "active" : ""}`}
              aria-pressed={activeFilter === "all"}
              onClick={() => setActiveFilter("all")}
            >
              All
            </button>

            <button
              className={`panel-btn ${activeFilter === "pending" ? "active" : ""}`}
              aria-pressed={activeFilter === "pending"}
              onClick={() => setActiveFilter("pending")}
            >
              pending
            </button>

            <button
              className={`panel-btn ${activeFilter === "completed" ? "active" : ""}`}
              aria-pressed={activeFilter === "completed"}
              onClick={() => setActiveFilter("completed")}
            >
              Completed
            </button>
          </div>

          <Taskitems
            task={filteredTask}
            onEdit={openEdit}
            onDelete={setTaskToDelete}
            onToggle={handleToggle}
          />
        </section>
      </div>

      <Taskmodal
        open={open}
        onClose={() => {
          setOpen(false);
          setselectedtask(null);
        }}
        task={selectedTask?.task}
        addTask={saveTask}
      />

      {taskTodelete && (
        <div className="popup" onClick={() => setTaskToDelete(null)}>
          <div
            className="modal delete-confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="delete-title">Delete todo?</h2>
            <p>“{taskTodelete.title}” ko delete karna chahte hain?</p>

            <div className="delete-confirm-actions">
              <button
                type="button"
                className="confirm-cancel"
                onClick={() => setTaskToDelete(null)}
              >
                Cancel
              </button>

              <button
                className="confirm-delete"
                type="button"
                onClick={confirmDeleteTask}
              >
                <span className="confirm-delete__text">Delete</span>
                <span className="confirm-delete__icon">
                  <FaRegTrashAlt aria-hidden="true" />
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
export default Dashboard;
