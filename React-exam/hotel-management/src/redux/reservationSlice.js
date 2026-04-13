const API_URL = "http://localhost:5000";

// Action Types
const FETCH_RESERVATIONS_REQUEST = "FETCH_RESERVATIONS_REQUEST";
const FETCH_RESERVATIONS_SUCCESS = "FETCH_RESERVATIONS_SUCCESS";
const FETCH_RESERVATIONS_FAILURE = "FETCH_RESERVATIONS_FAILURE";
const ADD_RESERVATION_SUCCESS = "ADD_RESERVATION_SUCCESS";
const UPDATE_RESERVATION_SUCCESS = "UPDATE_RESERVATION_SUCCESS";
const DELETE_RESERVATION_SUCCESS = "DELETE_RESERVATION_SUCCESS";
const RESERVATION_REQUEST = "RESERVATION_REQUEST";
const RESERVATION_FAILURE = "RESERVATION_FAILURE";

const initialState = {
  reservations: [],
  loading: false,
  error: null,
};

// Reducer
const reservationReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_RESERVATIONS_REQUEST:
    case RESERVATION_REQUEST:
      return { ...state, loading: true, error: null };

    case FETCH_RESERVATIONS_SUCCESS:
      return { ...state, loading: false, reservations: action.payload, error: null };

    case ADD_RESERVATION_SUCCESS:
      return { ...state, loading: false, reservations: [...state.reservations, action.payload], error: null };

    case UPDATE_RESERVATION_SUCCESS:
      return {
        ...state, loading: false, error: null,
        reservations: state.reservations.map((r) => r.id === action.payload.id ? action.payload : r),
      };

    case DELETE_RESERVATION_SUCCESS:
      return {
        ...state, loading: false, error: null,
        reservations: state.reservations.filter((r) => r.id !== action.payload),
      };

    case FETCH_RESERVATIONS_FAILURE:
    case RESERVATION_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};

// Actions
export const fetchReservations = () => async (dispatch) => {
  dispatch({ type: FETCH_RESERVATIONS_REQUEST });
  try {
    const res = await fetch(`${API_URL}/reservations`);
    if (!res.ok) throw new Error("Failed to fetch reservations");
    dispatch({ type: FETCH_RESERVATIONS_SUCCESS, payload: await res.json() });
  } catch (error) {
    dispatch({ type: FETCH_RESERVATIONS_FAILURE, payload: error.message });
  }
};

export const makeReservation = (reservation) => async (dispatch) => {
  dispatch({ type: RESERVATION_REQUEST });
  try {
    const res = await fetch(`${API_URL}/reservations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(reservation),
    });
    if (!res.ok) throw new Error("Failed to make reservation");
    const data = await res.json();
    dispatch({ type: ADD_RESERVATION_SUCCESS, payload: data });
    return data;
  } catch (error) {
    dispatch({ type: RESERVATION_FAILURE, payload: error.message });
    throw error;
  }
};

export const updateReservation = (id, updatedData) => async (dispatch) => {
  dispatch({ type: RESERVATION_REQUEST });
  try {
    const res = await fetch(`${API_URL}/reservations/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    });
    if (!res.ok) throw new Error("Failed to update reservation");
    const data = await res.json();
    dispatch({ type: UPDATE_RESERVATION_SUCCESS, payload: data });
    return data;
  } catch (error) {
    dispatch({ type: RESERVATION_FAILURE, payload: error.message });
    throw error;
  }
};

export const cancelReservation = (id) => async (dispatch) => {
  dispatch({ type: RESERVATION_REQUEST });
  try {
    const res = await fetch(`${API_URL}/reservations/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to cancel reservation");
    dispatch({ type: DELETE_RESERVATION_SUCCESS, payload: id });
  } catch (error) {
    dispatch({ type: RESERVATION_FAILURE, payload: error.message });
    throw error;
  }
};

export default reservationReducer;
