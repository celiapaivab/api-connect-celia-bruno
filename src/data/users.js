// Array em memória para armazenamento provisório dos usuários
let users = [];

// Contador para geração de IDs incrementais
let nextId = 1;

module.exports = {
  users,
  getNextId: () => nextId++,
};
