export const getProfile = async (req, res) => {
  res.json({ id: req.user._id, name: req.user.name, email: req.user.email });
};

export const updateProfile = async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: 'invalid input' });
  req.user.name = name;
  await req.user.save();
  res.json({ id: req.user._id, name: req.user.name, email: req.user.email });
};
