import {
  FETCH_ROOMS_REQUEST,
  FETCH_ROOMS_SUCCESS,
  FETCH_ROOMS_FAILURE,
} from "./actionTypes";

const API_URL = "http://localhost:5000";

// Fetch all rooms from the JSON Server
export const fetchRooms = () => {
  return async (dispatch) => {
    dispatch({ type: FETCH_ROOMS_REQUEST });
    try {
      const response = await fetch(`${API_URL}/rooms`);
      if (!response.ok) {
        throw new Error("Failed to fetch rooms");
      }
      const data = await response.json();
      dispatch({ type: FETCH_ROOMS_SUCCESS, payload: data });
    } catch (error) {
      dispatch({ type: FETCH_ROOMS_FAILURE, payload: error.message });
    }
  };
};
