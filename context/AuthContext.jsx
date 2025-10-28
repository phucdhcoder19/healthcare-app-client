import { createContext, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useEffect } from "react";
axios.defaults.baseURL = "http://localhost:3000";
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("x-access-token"));
  const [authUser, setAuthUser] = useState(
    localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user"))
      : null
  );
  console.log("token", token);
  const login = async (userData) => {
    try {
      const res = await axios.post("/v1/auth/login", userData, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      if (res.data.success) {
        setToken(res.data.data.tokens.accessToken);
        setAuthUser(res.data.data.user);
        axios.defaults.headers.common["x-access-token"] =
          res.data.data.tokens.accessToken;
        localStorage.setItem(
          "x-access-token",
          res.data.data.tokens.accessToken
        );
        localStorage.setItem("user", JSON.stringify(res.data.data.user));
      } else {
        return { success: false, message: res.data.message || "Login failed" };
      }
      return res;
    } catch (error) {
      console.error(
        "Login error",
        error?.response?.data || error.message || error
      );
      return {
        success: false,
        message: "Login failed. Please check your credentials.",
      };
    }
  };

  const signup = async (userData) => {
    try {
      const res = await axios.post("/v1/users", userData, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: false,
      });

      if (res.data.success) {
        setToken(res.data.data.tokens.accessToken);
        setAuthUser(res.data.userData);
        axios.defaults.headers.common["x-access-token"] =
          res.data.data.tokens.accessToken;
        localStorage.setItem(
          "x-access-token",
          res.data.data.tokens.accessToken
        );
        localStorage.setItem("user", JSON.stringify(res.data.userData));
      } else {
        return { success: false, message: res.data.message || "Signup failed" };
      }
      return res;
    } catch (error) {
      console.error(
        "Signup error",
        error?.response?.data || error.message || error
      );
      return {
        success: false,
        message: error?.response?.data?.message || error.message,
      };
    }
  };

  const logout = async () => {
    try {
      const res = await axios.post(
        "/v1/auth/logout",
        {},
        {
          headers: {
            "Content-Type": "application/json",
            "x-access-token": token,
          },
          withCredentials: true,
        }
      );
      setToken(null);
      console.log("authUser", authUser);
      setAuthUser(null);
      axios.defaults.headers.common["x-access-token"] = null;
      localStorage.removeItem("x-access-token");
      localStorage.removeItem("user");
      console.log("Logout successful");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const updateProfile = async (body) => {
    try {
      const userId = authUser?.user_id;
      if (!userId) {
        toast.error("Không tìm thấy user_id.");
        return;
      }
      const { data } = await axios.put(`/v1/users/${userId}`, body, {
        headers: {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
      });
      console.log("update data", data);
      if (data.user) {
        setAuthUser(data.user);
        localStorage.setItem("user", JSON.stringify(data.user));
        toast.success("Cập nhật thành công!");
      } else {
        toast.error("Failed to update user.");
      }
    } catch (error) {
      toast.error("Failed to update user.");
      console.error(error);
    }
  };

  const getAllAppointments = async () => {
    try {
      const res = await axios.get("/v1/appointments/my-appointments", {
        headers: {
          "Content-Type": "application/json",
          "x-access-token": token,
        },
      });
      console.log("Appointments fetched", res);
      return res;
    } catch (error) {
      console.error("Error fetching appointments", error);
      return { success: false, message: "Failed to fetch appointments." };
    }
  };

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["token"] = token;
    }
  }, []);
  const value = {
    axios,
    token,
    authUser,
    login,
    logout,
    updateProfile,
    signup,
    setAuthUser,
    getAllAppointments,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
