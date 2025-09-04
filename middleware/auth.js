export const PROTECTED = (req, res, next) => {
  if (!req.session.isLoggedIn) {
    return res.redirect("/auth/login");
  }
  next();
};

export const GUEST = (req, res, next) => {
  if (req.session.isLoggedIn) {
    return res.redirect("/diary/my");
  }
  next();
};
