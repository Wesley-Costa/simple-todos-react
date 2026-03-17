import React, { useState } from "react";
import { Meteor } from "meteor/meteor";
import { Accounts } from "meteor/accounts-base";

export const LoginForm = () => {
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const clearForm = () => {
    setUsername("");
    setPassword("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    if (isRegisterMode) {
      Accounts.createUser(
        {
          username: username.trim(),
          password,
        },
        (err) => {
          setIsSubmitting(false);

          if (err) {
            setError(err.reason || "Não foi possível cadastrar.");
            return;
          }

          clearForm();
        }
      );

      return;
    }

    Meteor.loginWithPassword(username.trim(), password, (err) => {
      setIsSubmitting(false);

      if (err) {
        setError(err.reason || "Usuário ou senha inválidos.");
        return;
      }

      clearForm();
    });
  };

  const toggleMode = () => {
    setError("");
    setIsRegisterMode((prev) => !prev);
  };

  return (
    <div className="auth-card">
      <div className="auth-header">
        <h1>{isRegisterMode ? "Criar Conta" : "Entrar"}</h1>
        <p>
          {isRegisterMode
            ? "Cadastre um usuário para acessar seu To-Do."
            : "Entre com seu usuário para ver suas tasks."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="login-form">
        <div className="auth-field">
          <label htmlFor="username">Usuário</label>
          <input
            id="username"
            type="text"
            placeholder="Digite seu usuário"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            minLength={3}
          />
        </div>

        <div className="auth-field">
          <label htmlFor="password">Senha</label>
          <input
            id="password"
            type="password"
            placeholder="Digite sua senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
        </div>

        {error ? <p className="auth-error">{error}</p> : null}

        <button type="submit" className="auth-submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Processando..."
            : isRegisterMode
            ? "Cadastrar"
            : "Entrar"}
        </button>
      </form>

      <div className="auth-footer">
        <span>
          {isRegisterMode ? "Já tem conta?" : "Ainda não tem conta?"}
        </span>

        <button
          type="button"
          className="auth-switch"
          onClick={toggleMode}
        >
          {isRegisterMode ? "Fazer login" : "Cadastrar usuário"}
        </button>
      </div>
    </div>
  );
};