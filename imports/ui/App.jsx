import React, { useState } from "react";
import { Link } from "react-router";
import { Meteor } from "meteor/meteor";
import { useSubscribe, useTracker } from "meteor/react-meteor-data";

import { Task } from "./Task";
import { TaskForm } from "./TaskForm";
import { LoginForm } from "./LoginForm";
import { AppShell } from "./AppShell";
import { TasksCollection } from "../api/TasksCollection";

export const App = () => {
  const [hideCompleted, setHideCompleted] = useState(false);

  const user = useTracker(() => Meteor.user());
  const isTasksLoading = useSubscribe("tasks");

  const hideCompletedFilter = { isChecked: { $ne: true } };

  const tasksFilter = hideCompleted ? hideCompletedFilter : {};

  const pendingTasksCount = useTracker(() => {
    if (!user) return 0;
    return TasksCollection.find(hideCompletedFilter).count();
  });

  const tasks = useTracker(() => {
    if (!user) return [];

    return TasksCollection.find(tasksFilter, {
      sort: { createdAt: -1 },
    }).fetch();
  });

  const pendingTasksTitle =
    pendingTasksCount > 0 ? ` (${pendingTasksCount})` : "";

  const handleLogout = () => {
    Meteor.logout();
  };

  const handleToggleHideCompleted = () => {
    setHideCompleted((prev) => !prev);
  };

  const handleToggleChecked = ({ _id, isChecked }) => {
    Meteor.callAsync("tasks.toggleChecked", { _id, isChecked });
  };

  const handleDelete = ({ _id }) => {
    Meteor.callAsync("tasks.delete", { _id });
  };

  if (isTasksLoading()) {
    return (
      <AppShell contentClassName="main">
        <div>Loading...</div>
      </AppShell>
    );
  }

  return (
    <AppShell contentClassName="main">
      {user ? (
        <>
          <div className="title-row">
            <h1>
              📝 To Do List
              {pendingTasksTitle}
            </h1>

            <div className="user-controls">
              <Link to="/profile" className="user-profile" title="Meu perfil">
                <span>{user.username}</span>
              </Link>

              <button
                type="button"
                className="logout-icon"
                onClick={handleLogout}
                title="Sair"
              >
                🚪
              </button>
            </div>
          </div>

          <TaskForm />

          <div className="filter">
            <button
              type="button"
              className={hideCompleted ? "is-active" : ""}
              onClick={handleToggleHideCompleted}
            >
              {hideCompleted ? "Show All" : "Hide Completed"}
            </button>
          </div>

          <ul>
            {tasks.map((task) => (
              <Task
                key={task._id}
                task={task}
                onCheckboxClick={handleToggleChecked}
                onDeleteClick={handleDelete}
              />
            ))}
          </ul>
        </>
      ) : (
        <LoginForm />
      )}
    </AppShell>
  );
};
