import { authErrors } from "./errors.js";

export const registerValidation = (body) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const errors = [];
  if (!body.fullName) {
    errors.push(authErrors.fullName.required);
  } else {
    if (body.fullName.length < 2) {
      errors.push(authErrors.fullName.min);
    }
    if (body.fullName.length > 100) {
      errors.push(authErrors.fullName.max);
    }
  }
  if (body.email) {
    if (emailRegex.test(body.email) === false) {
      errors.push(authErrors.email.invalid);
    }
  } else {
    errors.push(authErrors.email.required);
  }
  if (!body.password) {
    errors.push(authErrors.password.required);
  } else {
    if (body.password.length < 6) {
      errors.push(authErrors.password.min);
    }
    if (body.password.length > 100) {
      errors.push(authErrors.password.max);
    }
  }
  if (body.password !== body.password2) {
    errors.push(authErrors.password.doNotMatch);
  }
  return errors;
};
