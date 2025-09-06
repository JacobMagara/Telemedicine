export const mockApi = {
  users: JSON.parse(localStorage.getItem("users")) || [],
  currentUser: JSON.parse(localStorage.getItem("currentUser")) || null,

  save() {
    localStorage.setItem("users", JSON.stringify(this.users));
    localStorage.setItem("currentUser", JSON.stringify(this.currentUser));
  },

  getCurrentUser() {
    return this.currentUser;
  },

  login(email, password) {
    const user = this.users.find((u) => u.email === email && u.password === password);
    if (user) {
      this.currentUser = user;
      this.save();
      return user;
    }
    return null;
  },

  register(name, email, password) {
    const newUser = { id: Date.now(), name, email, password };
    this.users.push(newUser);
    this.currentUser = newUser;
    this.save();
    return newUser;
  },

  logout() {
    this.currentUser = null;
    this.save();
  },
};
