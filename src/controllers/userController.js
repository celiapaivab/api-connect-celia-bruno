const { users, getNextId } = require("../data/users");

const createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: "Nome e e-mail são obrigatórios",
    });
  }

  const newUser = {
    id: getNextId(),
    name,
    email,
  };

  users.push(newUser);

  res.status(201).json({
    data: newUser,
  });
};

const getUsers = (req, res) => {
  res.status(200).json(users);
};

const getUserById = (req, res) => {
  const id = Number(req.params.id);

  const user = users.find((user) => user.id === id);

  if (!user) {
    return res.status(404).json({
      message: "Usuário não encontrado",
    });
  }

  res.status(200).json(user);
};

const updateUser = (req, res) => {
  const id = Number(req.params.id);

  const userIndex = users.findIndex((user) => user.id === id);

  if (userIndex === -1) {
    return res.status(404).json({
      message: "Usuário não encontrado",
    });
  }

  const { name, email } = req.body;

  users[userIndex] = {
    id: users[userIndex].id,
    name,
    email,
  };

  res.status(200).json(users[userIndex]);
};

const deleteUser = (req, res) => {
  const id = Number(req.params.id);

  const userIndex = users.findIndex((user) => user.id === id);

  if (userIndex === -1) {
    return res.status(404).json({
      message: "Usuário não encontrado",
    });
  }

  users.splice(userIndex, 1);

  res.status(204).send();
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};
