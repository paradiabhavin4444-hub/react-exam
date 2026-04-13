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
} from "../actions/actionTypes";

const initialState = {
  reservations: [],
  loading: false,
  error: null,
};

const reservationReducer = (state = initialState, action) => {
  switch (action.type) {
    // Fetch
    case FETCH_RESERVATIONS_REQUEST:
    case ADD_RESERVATION_REQUEST:
    case UPDATE_RESERVATION_REQUEST:
    case DELETE_RESERVATION_REQUEST:
      return { ...state, loading: true, error: null };

    case FETCH_RESERVATIONS_SUCCESS:
      return { ...state, loading: false, reservations: action.payload, error: null };

    case FETCH_RESERVATIONS_FAILURE:
    case ADD_RESERVATION_FAILURE:
    case UPDATE_RESERVATION_FAILURE:
    case DELETE_RESERVATION_FAILURE:
      return { ...state, loading: false, error: action.payload };

    // Add
    case ADD_RESERVATION_SUCCESS:
      return {
        ...state,
        loading: false,
        reservations: [...state.reservations, action.payload],
        error: null,
      };

    // Update
    case UPDATE_RESERVATION_SUCCESS:
      return {
        ...state,
        loading: false,
        reservations: state.reservations.map((res) =>
          res.id === action.payload.id ? action.payload : res
        ),
        error: null,
      };

    // Delete
    case DELETE_RESERVATION_SUCCESS:
      return {
        ...state,
        loading: false,
        reservations: state.reservations.filter((res) => res.id !== action.payload),
        error: null,
      };

    default:
      return state;
  }
};

export default reservationReducer;
