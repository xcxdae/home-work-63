exports.setTheme = (req, res) => {
  const { theme } = req.body;

  if (!theme || !["light", "dark"].includes(theme)) {
    return res
      .status(400)
      .json({ message: "Невірна тема. Доступні: light, dark" });
  }

  res.cookie("theme", theme, {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: false,
    sameSite: "lax",
  });

  return res.json({ message: `Тема "${theme}" збережена в cookies` });
};

exports.getTheme = (req, res) => {
  const theme = req.cookies.theme || "light";
  return res.json({ theme });
};
