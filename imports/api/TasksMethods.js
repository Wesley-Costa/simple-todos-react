import { Meteor } from "meteor/meteor";
import { TasksCollection } from "./TasksCollection";

Meteor.methods({
  async "tasks.insert"(doc) {
    if (!this.userId) {
      throw new Meteor.Error("Not authorized.");
    }

    const text = doc?.text?.trim();

    if (!text) {
      throw new Meteor.Error("Text is required.");
    }

    return TasksCollection.insertAsync({
      text,
      userId: this.userId,
      createdAt: new Date(),
    });
  },

  async "tasks.toggleChecked"({ _id, isChecked }) {
    if (!this.userId) {
      throw new Meteor.Error("Not authorized.");
    }

    const task = await TasksCollection.findOneAsync(_id);

    if (!task) {
      throw new Meteor.Error("Task not found.");
    }

    if (task.userId !== this.userId) {
      throw new Meteor.Error("Access denied.");
    }

    return TasksCollection.updateAsync(_id, {
      $set: { isChecked: !isChecked },
    });
  },

  async "tasks.delete"({ _id }) {
    if (!this.userId) {
      throw new Meteor.Error("Not authorized.");
    }

    const task = await TasksCollection.findOneAsync(_id);

    if (!task) {
      throw new Meteor.Error("Task not found.");
    }

    if (task.userId !== this.userId) {
      throw new Meteor.Error("Access denied.");
    }

    return TasksCollection.removeAsync(_id);
  },

  async "tasks.updateText"({ _id, text }) {
    if (!this.userId) {
      throw new Meteor.Error("Not authorized.");
    }

    const task = await TasksCollection.findOneAsync(_id);

    if (!task) {
      throw new Meteor.Error("Task not found.");
    }

    if (task.userId !== this.userId) {
      throw new Meteor.Error("Access denied.");
    }

    const cleanText = text?.trim();

    if (!cleanText) {
      throw new Meteor.Error("Text is required.");
    }

    return TasksCollection.updateAsync(_id, {
      $set: {
        text: cleanText,
      },
    });
  },
});