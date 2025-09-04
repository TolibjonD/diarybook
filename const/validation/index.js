import { registerValidation } from "./auth.js";
import { authErrors } from "./errors.js";
import { loginErrors } from "./login.validation.js";

export const VALIDATION = {
  REGISTER: registerValidation,
  ERRORS: {
    REGISTER: authErrors,
    LOGIN: loginErrors,
  },
};
