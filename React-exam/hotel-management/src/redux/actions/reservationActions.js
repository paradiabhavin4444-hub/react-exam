import {
  FETCH_RESERVATIONS_REQUEST,
  FETCH_RESERVATIONS_SUCCESS,
  FETCH_RESERVATIONS_FAILURE,
  ADD_RESERVATION_REQUEST,
  ADD_RESERVATION_SUCCESS,
  ADD_RESERVATION_FAILURE,
  UPDATE_RESERVATION_REQUEST,
  UPDATE_RESERVATION_SUCCESS,
  UPDATE_RESERVATION_FAILURE,
  DELETE_RESERVATION_REQUEST,
  DELETE_RESERVATION_SUCCESS,
  DELETE_RESERVATION_FAILURE,
} from "./actionTypes";

const API_URL = "http://localhost:5000";

// Fetch all reservations
export const fetchReservations = () => {
  return async (dispatch) => {
    dispatch({ type: FETCH_RESERVATIONS_REQUEST });
    try {
      const response = await fetch(`${API_URL}/reservations`);
      if (!response.ok) {
        throw new Error("Failed to fetch reservations");
      }
      const data = await response.json();
      dispatch({ type: FETCH_RESERVATIONS_SUCCESS, payload: data });
    } catch (error) {
      dispatch({ type: FETCH_RESERVATIONS_FAILURE, payload: error.message });
    }
  };
};

// Add a new reservation
export const makeReservation = (reservation) => {
  return async (dispatch) => {
    dispatch({ type: ADD_RESERVATION_REQUEST });
    try {
      const response = await fetch(`${API_URL}/reservations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reservation),
      });
      if (!response.ok) {
        throw new Error("Failed to make reservation");
      }
      const data = await response.json();
      dispatch({ type: ADD_RESERVATION_SUCCESS, payload: data });
      return data;
    } catch (error) {
      dispatch({ type: ADD_RESERVATION_FAILURE, payload: error.message });
      throw error;
    }
  };
};

// Update an existing reservation
export const updateReservation = (id, updatedData) => {
  return async (dispatch) => {
    dispatch({ type: UPDATE_RESERVATION_REQUEST });
    try {
      const response = await fetch(`${API_URL}/reservations/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });
      if (!response.ok) {
        throw new Error("Failed to update reservation");
      }
      const data = await response.json();
      dispatch({ type: UPDATE_RESERVATION_SUCCESS, payload: data });
      return data;
    } catch (error) {
      dispatch({ type: UPDATE_RESERVATION_FAILURE, payload: error.message });
      throw error;
    }
  };
};

// Cancel (delete) a reservation
export const cancelReservation = (id) => {
  return async (dispatch) => {
    dispatch({ type: DELETE_RESERVATION_REQUEST });
    try {
      const response = await fetch(`${API_URL}/reservations/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to cancel reservation");
      }
      dispatch({ type: DELETE_RESERVATION_SUCCESS, payload: id });
    } catch (error) {
      dispatch({ type: DELETE_RESERVATION_FAILURE, payload: error.message });
      throw error;
    }
  };
};
