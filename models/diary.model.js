export default (sequelize, Sequelize) => {
  const Diary = sequelize.define(
    "diaries",
    {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
      },
      message: {
        type: Sequelize.STRING(500),
        allowNull: false,
      },
      imageUrl: {
        type: Sequelize.STRING(1000),
        allowNull: true,
      },
    },
    {
      timestamps: true,
    }
  );
  return Diary;
};
