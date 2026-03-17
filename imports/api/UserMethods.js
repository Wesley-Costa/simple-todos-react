import { Meteor } from "meteor/meteor";
import { Accounts } from "meteor/accounts-base";

Meteor.methods({
  async "users.updateUsername"({ username }) {
    if (!this.userId) {
      throw new Meteor.Error("Not authorized.");
    }

    const cleanUsername = username?.trim();

    if (!cleanUsername) {
      throw new Meteor.Error("Username is required.");
    }

    if (cleanUsername.length < 3) {
      throw new Meteor.Error("Username must have at least 3 characters.");
    }

    await Accounts.setUsername(this.userId, cleanUsername);

    return true;
  },
});