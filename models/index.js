import { Sequelize } from "sequelize";
import { sequelize } from "../config/db.js";
import Diary from "./diary.model.js";
import Comment from "./comment.model.js";
import userModel from "./user.model.js";

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;
db.Diary = Diary(sequelize, Sequelize);
db.Comment = Comment(sequelize, Sequelize);
db.User = userModel(sequelize, Sequelize);

db.User.hasMany(db.Diary, {
  as: "diaries",
  foreignKey: "userId",
  onDelete: "CASCADE",
});

db.User.hasMany(db.Comment, {
  as: "comments",
  foreignKey: "userId",
  onDelete: "CASCADE",
});

db.Diary.hasMany(db.Comment, {
  as: "comments",
  foreignKey: "diaryId",
  onDelete: "CASCADE",
  hooks: true,
});

db.Diary.belongsTo(db.User, {
  foreignKey: "userId",
  as: "user",
  onDelete: "CASCADE",
});
db.Comment.belongsTo(db.Diary, {
  foreignKey: "diaryId",
  as: "diary",
  onDelete: "CASCADE",
});
db.Comment.belongsTo(db.User, {
  foreignKey: "userId",
  as: "user",
  onDelete: "CASCADE", 
});

export default db;
