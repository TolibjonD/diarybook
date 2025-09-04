export const authErrors = {
  password: {
    min: "Password must be at least 6 characters long",
    max: "Password must be at most 100 characters long",
    required: "Password is required",
    doNotMatch: "Passwords do not match, please try again.",
  },
  fullName: {
    required: "Full name is required",
    min: "Full name must be at least 2 characters long",
    max: "Full name must be at most 100 characters long",
  },
  email: {
    required: "Email is required",
    invalid: "Email is not valid",
    exists: "Email already exists",
  },
  
};
