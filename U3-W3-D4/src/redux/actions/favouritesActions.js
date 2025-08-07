import { ADD_FAVOURITE, REMOVE_FAVOURITE } from "../actionTypes";

export const addFavourite = (job) => ({
  type: ADD_FAVOURITE,
  payload: job,
});

export const removeFavourite = (company) => ({
  type: REMOVE_FAVOURITE,
  payload: company,
});
