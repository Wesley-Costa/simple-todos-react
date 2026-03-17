import { createRoot } from "react-dom/client";
import { Meteor } from "meteor/meteor";
import { App } from "/imports/ui/App";
import "/imports/ui/styles.css";
import { BrowserRouter, Routes, Route } from "react-router";
import { TaskDetails } from "/imports/ui/TaskDetails";
import { Profile } from "../imports/ui/Profile";

import "../imports/api/TasksMethods"; 

Meteor.startup(() => {
  const container = document.getElementById("react-target");
  const root = createRoot(container);
  root.render(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/tasks/:taskId" element={<TaskDetails /> }/>
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
});
