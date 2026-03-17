import React, { useState } from "react";
import { Meteor } from "meteor/meteor";
import { useParams, useNavigate } from "react-router";
import { useTracker, useSubscribe } from "meteor/react-meteor-data";
import { TasksCollection } from "../api/TasksCollection.js";
import { AppShell } from "./AppShell";

export const TaskDetails = () => {
  const { taskId } = useParams();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState("");

  const isLoading = useSubscribe("tasks");
  const user = useTracker(() => Meteor.user());

  const task = useTracker(() => {
    if (!user) return null;
    return TasksCollection.findOne(taskId);
  });

  const handleStartEdit = () => {
    setDraftText(task.text);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setDraftText(task.text);
    setIsEditing(false);
  };

  const handleSave = async () => {
    const confirmed = window.confirm("Deseja salvar a alteração desta task?");
    if (!confirmed) return;

    await Meteor.callAsync("tasks.updateText", {
      _id: task._id,
      text: draftText,
    });

    setIsEditing(false);
  };

  if (isLoading()) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return (
      <AppShell contentClassName="task-details-page">
        <h1>Visualizar Task</h1>
        <p>Você precisa estar logado.</p>
      </AppShell>
    );
  }

  if (!task) {
    return (
      <AppShell contentClassName="task-details-page">
        <div className="detail-topbar">
          <button
            type="button"
            className="ghost-button"
            onClick={() => navigate("/")}
          >
            ← Voltar
          </button>
        </div>

        <div className="detail-panel">
          <h1 className="detail-title">Task não encontrada</h1>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell contentClassName="task-details-page">
      <div className="detail-topbar">
        <button
          type="button"
          className="ghost-button"
          onClick={() => navigate("/")}
        >
          ← Voltar
        </button>

        {!isEditing ? (
          <button
            type="button"
            className="primary-action"
            onClick={handleStartEdit}
          >
            Editar
          </button>
        ) : (
          <div className="detail-actions-inline">
            <button
              type="button"
              className="secondary-action"
              onClick={handleCancelEdit}
            >
              Cancelar
            </button>
            <button
              type="button"
              className="primary-action"
              onClick={handleSave}
            >
              Salvar
            </button>
          </div>
        )}
      </div>

      <div className="detail-panel">
        <h1 className="detail-title">Visualizar Task</h1>

        <div className="detail-meta-grid">
          <div className="detail-info-card">
            <span className="detail-info-label">Autor</span>
            <span className="detail-info-value">{user.username}</span>
          </div>

          <div className="detail-info-card">
            <span className="detail-info-label">Status</span>
            <span
              className={`detail-status ${task.isChecked ? "done" : "pending"}`}
            >
              {task.isChecked ? "Concluída" : "Pendente"}
            </span>
          </div>
        </div>

        <div className="detail-content-block">
          <span className="detail-info-label">Conteúdo</span>

          {isEditing ? (
            <textarea
              className="detail-editor"
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
            />
          ) : (
            <div className="detail-text-card">
              <p className="detail-text">{task.text}</p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
};
