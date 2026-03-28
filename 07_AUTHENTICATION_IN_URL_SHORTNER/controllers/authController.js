import User from "../models/User.js";

export async function signup(req, res) {
  const { name, email, password } = req.body;
  try {
    const user = new User({ name, email, password });
    await user.save();
    req.session.userId = user._id;
    res.redirect("/");
  } catch (err) {
    res.render("signup", { error: "Email already exists" });
  }
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    return res.render("login", { error: "Invalid email or password" });
  }
  req.session.userId = user._id;
  res.redirect("/");
}

export function logout(req, res) {
  req.session.destroy(() => {
    res.redirect("/login");
  });
}
