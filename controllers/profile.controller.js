import db from "../models/index.js";

const { User, Diary } = db;

export const getProfile = async (req, res) => {
  try {
    const isAuthenticated = req.session.isLoggedIn ?? false;
    const userId = req.session.user?.id;
    if (!userId) {
      return res.redirect("/login");
    }
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).send("User not found");
    }

    const diaries = await Diary.findAll({ where: { userId }, raw: true });
    res.render("profile/profile", {
      title: "Profile",
      user: user.get({ plain: true }),
      diariesLength: diaries.length,
      isAuthenticated,
    });
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).send("Server error");
  }
};

export const updateForm = async (req, res) => {
  try {
    const isAuthenticated = req.session.isLoggedIn ?? false;
    const userId = req.session.user?.id;
    if (!userId) {
      return res.redirect("/login");
    }
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).send("User not found");
    }
    res.render("profile/edit", {
      title: "Profile",
      user: user.get({ plain: true }),
      isAuthenticated,
    });
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).send("Server error");
  }
};
export const update = async (req, res) => {
  try {
    const userId = req.session.user?.id;
    if (!userId) {
      return res.redirect("/login");
    }
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).send("User not found");
    }
    const { fullName, email } = req.body;
    const values = {
      fullName: user.fullName,
      email: user.email,
    };
    const errors = {
      email: [],
      fullName: [],
      global: [],
    };
    // check email is already registered
    if (email !== user.email) {
      const existingUser = await User.findOne({
        where: { email },
      });
      if (existingUser) {
        values.email = email;
        errors.email.push("Email is already registered");
      }
    }
    // check if fullName is empty
    if (!fullName.trim()) {
      values.fullName = fullName;
      errors.fullName.push("Full name is required");
    }
    if (errors.email.length || errors.fullName.length) {
      values.email = email;
      values.fullName = fullName;
      errors.global.push("Please fix the errors below");
    }
    if (
      errors.global.length ||
      Object.values(errors).some((field) => field.length)
    ) {
      return res.render("profile/edit", {
        title: "Edit Profile",
        errors,
        values,
        user: user.get({ plain: true }),
      });
    }
    await User.update({ fullName, email }, { where: { id: userId } });
    res.redirect("/profile");
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).send("Server error");
  }
};
