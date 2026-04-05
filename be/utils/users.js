let users = [];

export const addUser = (id, username) => {
  const cleanUsername = username?.trim();

  if (!cleanUsername) {
    return null;
  }

  users = users.filter((user) => user.id !== id);

  const user = { id, username: cleanUsername };
  users.push(user);
  return user;
};

export const removeUser = (id) => {
  const user = users.find((u) => u.id === id);
  users = users.filter((u) => u.id !== id);
  return user;
};

export const getUser = (id) => {
  return users.find((u) => u.id === id);
};

export const getUsers = () => users;
