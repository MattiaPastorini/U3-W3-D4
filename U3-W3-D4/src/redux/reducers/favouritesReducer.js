import { ADD_FAVOURITE, REMOVE_FAVOURITE } from "../actionTypes";

const initialState = [];

const favouritesReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_FAVOURITE:
      return [...state, action.payload];
    case REMOVE_FAVOURITE:
      return state.filter((job) => job.company_name !== action.payload);
    default:
      return state;
  }
};

export default favouritesReducer;
