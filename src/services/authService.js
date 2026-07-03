import axiosInstance from "../api/axiosInstance";

// JSON Server has no real auth, so we simulate login/register via query filters.
export const authService = {
  async login({ email, password }) {
    const { data } = await axiosInstance.get("/users", {
      params: { email },
    });
    const user = data[0];
    if (!user || user.password !== password) {
      throw { message: "Invalid email or password", status: 401 };
    }
    return user;
  },

  async register({ username, email, password }) {
    const existing = await axiosInstance.get("/users", { params: { email } });
    if (existing.data.length > 0) {
      throw { message: "Email already registered", status: 409 };
    }
    const newUser = {
      username,
      email,
      password,
      avatarUrl: `https://i.pravatar.cc/150?u=${encodeURIComponent(email)}`,
    };
    const { data } = await axiosInstance.post("/users", newUser);
    return data;
  },
};
