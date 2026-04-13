const API_URL = "http://localhost:5000";

// Action Types
const LOGIN_REQUEST = "LOGIN_REQUEST";
const LOGIN_SUCCESS = "LOGIN_SUCCESS";
const LOGIN_FAILURE = "LOGIN_FAILURE";
const LOGOUT = "LOGOUT";

// Check localStorage for persisted user
const storedUser = localStorage.getItem("user");

const initialState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  isAuthenticated: !!storedUser,
  loading: false,
  error: null,
};

// Reducer
const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_REQUEST:
      return { ...state, loading: true, error: null };
    case LOGIN_SUCCESS:
      return { ...state, loading: false, isAuthenticated: true, user: action.payload, error: null };
    case LOGIN_FAILURE:
      return { ...state, loading: false, isAuthenticated: false, user: null, error: action.payload };
    case LOGOUT:
      return { ...state, isAuthenticated: false, user: null, loading: false, error: null };
    default:
      return state;
  }
};

// Actions
export const loginUser = (username, password) => async (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });
  try {
    const res = await fetch(`${API_URL}/users?username=${username}`);
    if (!res.ok) throw new Error("Server error");
    const users = await res.json();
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

export const logoutUser = () => {
  localStorage.removeItem("user");
  return { type: LOGOUT };
};

export default authReducer;
