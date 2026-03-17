import React, { useState } from "react";
import { Meteor } from "meteor/meteor";
import { Link, useNavigate } from "react-router";
import { useSubscribe, useTracker } from "meteor/react-meteor-data";

import { AppShell } from "./AppShell.jsx";
import { TasksCollection } from "../api/TasksCollection.js";

export const Profile = () => {
  const navigate = useNavigate();
  const user = useTracker(() => Meteor.user());
  const isLoading = useSubscribe("tasks");

  const myTasksCount = useTracker(() => {
    if (!user) {
      return 0;
    }

    return TasksCollection.find().count();
  });

  const [isEditing, setIsEditing] = useState(false);
  const [draftUsername, setDraftUsername] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const handleStartEdit = () => {
    setDraftUsername(user?.username ?? "");
    setError("");
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setDraftUsername(user?.username ?? "");
    setError("");
    setIsEditing(false);
  };

  const handleSave = async () => {
    setError("");

    const clean = draftUsername.trim();

    if (!clean) {
      setError("Digite um nome de usuário.");
      return;
    }

    const confirmed = window.confirm("Deseja salvar a alteração do nome de usuário?");
    if (!confirmed) return;

    try {
      setIsSaving(true);

      await Meteor.callAsync("users.updateUsername", {
        username: clean,
      });

      setIsEditing(false);
    } catch (err) {
      setError(err?.reason || "Não foi possível atualizar o usuário.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = () => {
    Meteor.logout(() => {
      navigate("/");
    });
  };

  if (isLoading()) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return (
      <AppShell contentClassName="profile-page">
        <div className="detail-topbar">
          <Link to="/" className="ghost-button">
            ← Voltar
          </Link>
        </div>

        <div className="profile-panel">
          <h1 className="profile-title">Perfil</h1>
          <p className="profile-subtitle">Você precisa estar logado.</p>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell contentClassName="profile-page">
      <div className="detail-topbar">
        <Link to="/" className="ghost-button">
          ← Voltar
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

      <div className="profile-panel">
        <div className="profile-heading">
          <div className="profile-avatar">
            {user.username?.[0]?.toUpperCase() ?? "U"}
          </div>

          <div>
            <h1 className="profile-title">Meu Perfil</h1>
            <p className="profile-subtitle">
              Visualize e edite os dados da sua conta
            </p>
          </div>
        </div>

        <div className="profile-grid">
          <div className="profile-info-card">
            <span className="profile-label">Usuário</span>

            {!isEditing ? (
              <span className="profile-value">{user.username}</span>
            ) : (
              <input
                type="text"
                value={draftUsername}
                onChange={(e) => setDraftUsername(e.target.value)}
                placeholder="Digite seu usuário"
              />
            )}
          </div>

          <div className="profile-info-card">
            <span className="profile-label">Tasks criadas</span>
            <span className="profile-value">{myTasksCount}</span>
          </div>
        </div>

        {error ? <p className="profile-error">{error}</p> : null}

        <div className="profile-actions">
          {!isEditing ? (
            <button
              type="button"
              className="primary-action"
              onClick={handleStartEdit}
            >
              Editar
            </button>
          ) : (
            <>
              <button
                type="button"
                className="secondary-action"
                onClick={handleCancelEdit}
                disabled={isSaving}
              >
                Cancelar
              </button>

              <button
                type="button"
                className="primary-action"
                onClick={handleSave}
                disabled={isSaving}
              >
                {isSaving ? "Salvando..." : "Salvar"}
              </button>
            </>
          )}
        </div>
      </div>
    </AppShell>
  );
};