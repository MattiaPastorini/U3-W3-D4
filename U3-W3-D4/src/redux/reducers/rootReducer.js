import { combineReducers } from "redux";
import jobsReducer from "./jobsReducer";
import favouritesReducer from "./favouritesReducer";

const rootReducer = combineReducers({
  jobsState: jobsReducer,
  favourites: favouritesReducer,
});

export default rootReducer;
