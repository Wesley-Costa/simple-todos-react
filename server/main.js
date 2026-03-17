import { Meteor } from "meteor/meteor";
import { Accounts } from "meteor/accounts-base";
import { TasksCollection } from "/imports/api/TasksCollection.js";
import "/imports/api/TasksPublications.js";
import "/imports/api/TasksMethods.js";
import "/imports/api/UserMethods.js";

const SEED_USERNAME = "meteorite";
const SEED_PASSWORD = "password";

const insertTask = async (taskText, user) => {
  return TasksCollection.insertAsync({
    text: taskText,
    userId: user._id,
    createdAt: new Date(),
  });
};

Meteor.startup(async () => {
  let user = await Accounts.findUserByUsername(SEED_USERNAME);

  if (!user) {
    await Accounts.createUserAsync({
      username: SEED_USERNAME,
      password: SEED_PASSWORD,
    });

    user = await Accounts.findUserByUsername(SEED_USERNAME);
  }

  if ((await TasksCollection.find().countAsync()) === 0) {
    const seedTasks = [
      "First Task",
      "Second Task",
      "Third Task",
      "Fourth Task",
      "Fifth Task",
      "Sixth Task",
      "Seventh Task",
    ];

    for (const taskText of seedTasks) {
      await insertTask(taskText, user);
    }
  }
});