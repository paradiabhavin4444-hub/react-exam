import {
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  LOGOUT,
} from "./actionTypes";

const API_URL = "http://localhost:5000";

// Login user
export const loginUser = (username, password) => {
  return async (dispatch) => {
    dispatch({ type: LOGIN_REQUEST });
    try {
      const response = await fetch(`${API_URL}/users?username=${username}`);
      if (!response.ok) {
        throw new Error("Server error");
      }
      const users = await response.json();
      if (users.length > 0 && users[0].password === password) {
        const user = { id: users[0].id, username: users[0].username, name: users[0].name, role: users[0].role };
        localStorage.setItem("user", JSON.stringify(user));
        dispatch({ type: LOGIN_SUCCESS, payload: user });
        return user;
      } else {
        throw new Error("Invalid username or password");
      }
    } catch (error) {
      dispatch({ type: LOGIN_FAILURE, payload: error.message });
      throw error;
    }
  };
};

// Logout user
export const logoutUser = () => {
  localStorage.removeItem("user");
  return { type: LOGOUT };
};
