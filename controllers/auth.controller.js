import { VALIDATION } from "../const/validation/index.js";
import db from "../models/index.js";
import bcrypt from "bcryptjs";
const { User } = db;

export const loginPage = async (req, res) => {
  res.render("auth/login", {
    title: "Login",
    isAuthenticated: req.session.isLoggedIn || false,
    csrfToken: req.csrfToken(),
  });
};
export const registerPage = async (req, res) => {
  res.render("auth/register", {
    title: "Register",
    isAuthenticated: req.session.isLoggedIn || false,
  });
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      const isPasswordMatch = await bcrypt.compare(
        password,
        userExists.password
      );
      if (isPasswordMatch) {
        req.session.isLoggedIn = true;
        req.session.user = userExists;
        return req.session.save((err) => {
          if (err) throw err;
          res.redirect("/diary/my");
        });
      } else {
        return res.render("auth/login", {
          title: "Login",
          errors: [VALIDATION.ERRORS.LOGIN.password.invalid],
          values: { email, password },
        });
      }
    } else {
      return res.render("auth/login", {
        title: "Login",
        errors: [VALIDATION.ERRORS.LOGIN.invalid],
        values: { email, password },
      });
    }
  } catch (error) {
    console.log(error);
  }
};
export const register = async (req, res) => {
  try {
    const { fullName, email, password, password2 } = req.body;
    const values = {
      fullName,
      email,
      password,
      password2,
    };
    const errors = VALIDATION.REGISTER(values);
    if (errors.length > 0) {
      return res.render("auth/register", {
        title: "Register",
        errors,
        values,
      });
    }
    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      return res.render("auth/register", {
        title: "Register",
        errors: [VALIDATION.ERRORS.REGISTER.email.exists],
        values,
      });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = {
      fullName,
      email,
      password: hashedPassword,
    };
    await User.create(newUser);
    return res.redirect("/auth/login");
  } catch (error) {
    console.log(error);
  }
};

export const logout = async (req, res) => {
  req.session.destroy((err) => {
    if (err) throw err;
    res.redirect("/auth/login");
  });
};
