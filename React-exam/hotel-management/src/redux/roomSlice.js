const API_URL = "http://localhost:5000";

// Action Types
const FETCH_ROOMS_REQUEST = "FETCH_ROOMS_REQUEST";
const FETCH_ROOMS_SUCCESS = "FETCH_ROOMS_SUCCESS";
const FETCH_ROOMS_FAILURE = "FETCH_ROOMS_FAILURE";

const initialState = {
  rooms: [],
  loading: false,
  error: null,
};

// Reducer
const roomReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_ROOMS_REQUEST:
      return { ...state, loading: true, error: null };
    case FETCH_ROOMS_SUCCESS:
      return { ...state, loading: false, rooms: action.payload, error: null };
    case FETCH_ROOMS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

// Actions
export const fetchRooms = () => async (dispatch) => {
  dispatch({ type: FETCH_ROOMS_REQUEST });
  try {
    const res = await fetch(`${API_URL}/rooms`);
    if (!res.ok) throw new Error("Failed to fetch rooms");
    const data = await res.json();
    dispatch({ type: FETCH_ROOMS_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: FETCH_ROOMS_FAILURE, payload: error.message });
  }
};

export default roomReducer;
