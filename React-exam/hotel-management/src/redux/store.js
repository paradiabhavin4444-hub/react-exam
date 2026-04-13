import { configureStore, createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = "http://localhost:5000";

// --- AUTH SLICE ---
const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: JSON.parse(localStorage.getItem("user")) || null,
    isAuthenticated: !!localStorage.getItem("user"),
    loading: false,
  },
  reducers: {
    logout: (state) => {
      localStorage.removeItem("user");
      state.user = null;
      state.isAuthenticated = false;
    },
    loginSuccess: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.loading = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    }
  }
});

// --- ROOMS SLICE ---
const roomSlice = createSlice({
  name: "rooms",
  initialState: { rooms: [], loading: false, error: null },
  reducers: {
    setRooms: (state, action) => {
      state.rooms = action.payload;
      state.loading = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    }
  }
});

// --- RESERVATION SLICE ---
const reservationSlice = createSlice({
  name: "reservations",
  initialState: { reservations: [], loading: false },
  reducers: {
    setReservations: (state, action) => {
      state.reservations = action.payload;
      state.loading = false;
    },
    addReservation: (state, action) => {
      state.reservations.push(action.payload);
      state.loading = false;
    },
    removeReservation: (state, action) => {
      state.reservations = state.reservations.filter(r => r.id !== action.payload);
      state.loading = false;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    }
  }
});

// --- ACTIONS (Simple Thunks) ---
export const { loginSuccess, logout } = authSlice.actions;
export const { setRooms } = roomSlice.actions;
export const { setReservations, addReservation, removeReservation } = reservationSlice.actions;

export const loginUser = (username, password) => async (dispatch) => {
  dispatch(authSlice.actions.setLoading(true));
  const res = await fetch(`${API_URL}/users?username=${username}`);
  const data = await res.json();
  if (data.length > 0 && data[0].password === password) {
    localStorage.setItem("user", JSON.stringify(data[0]));
    dispatch(loginSuccess(data[0]));
  } else {
    dispatch(authSlice.actions.setLoading(false));
    throw new Error("Login failed");
  }
};

export const logoutUser = () => (dispatch) => {
  dispatch(logout());
};

export const fetchRooms = () => async (dispatch) => {
  dispatch(roomSlice.actions.setLoading(true));
  const res = await fetch(`${API_URL}/rooms`);
  const data = await res.json();
  dispatch(setRooms(data));
};

export const fetchReservations = () => async (dispatch) => {
  dispatch(reservationSlice.actions.setLoading(true));
  const res = await fetch(`${API_URL}/reservations`);
  const data = await res.json();
  dispatch(setReservations(data));
};

export const makeReservation = (booking) => async (dispatch) => {
  dispatch(reservationSlice.actions.setLoading(true));
  const res = await fetch(`${API_URL}/reservations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking)
  });
  const data = await res.json();
  dispatch(addReservation(data));
};

export const cancelReservation = (id) => async (dispatch) => {
  dispatch(reservationSlice.actions.setLoading(true));
  await fetch(`${API_URL}/reservations/${id}`, { method: "DELETE" });
  dispatch(removeReservation(id));
};

// --- STORE ---
const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    rooms: roomSlice.reducer,
    reservations: reservationSlice.reducer
  }
});

export default store;
