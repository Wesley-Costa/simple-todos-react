import { Meteor } from "meteor/meteor";
import { TasksCollection } from "./TasksCollection.js";

Meteor.publish("tasks", function () {
  const userId = this.userId;
  if (!userId) {
    return this.ready();
  }
  
  return TasksCollection.find({ userId: this.userId }, {
    sort: { createdAt: -1 },
  });
});