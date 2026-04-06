const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const users = [];

exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ message: "username і password обовʼязкові" });
    }

    const existingUser = users.find((user) => user.username === username);
    if (existingUser) {
      return res.status(400).json({ message: "Користувач вже існує" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: users.length + 1,
      username,
      password: hashedPassword,
    };

    users.push(newUser);

    return res.status(201).json({
      message: "Реєстрація успішна",
      user: {
        id: newUser.id,
        username: newUser.username,
      },
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Помилка реєстрації", error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = users.find((user) => user.username === username);
    if (!user) {
      return res.status(400).json({ message: "Користувача не знайдено" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Невірний пароль" });
    }

    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" },
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 1000,
    });

    return res.json({
      message: "Вхід успішний",
      token,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Помилка входу", error: error.message });
  }
};

exports.logout = (req, res) => {
  res.clearCookie("token");
  return res.json({ message: "Вихід виконано успішно" });
};

exports.profile = (req, res) => {
  return res.json({
    message: "Захищений маршрут доступний",
    user: req.user,
  });
};
