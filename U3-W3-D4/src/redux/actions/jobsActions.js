import {
  FETCH_JOBS_REQUEST,
  FETCH_JOBS_SUCCESS,
  FETCH_JOBS_FAILURE,
} from "../actionTypes";

export const fetchJobs = (query) => {
  return async (dispatch) => {
    dispatch({ type: FETCH_JOBS_REQUEST });

    try {
      const response = await fetch(
        `https://strive-benchmark.herokuapp.com/api/jobs?search=${query}&limit=20`
      );
      if (!response.ok) throw new Error("Errore nella richiesta");

      const { data } = await response.json();
      dispatch({ type: FETCH_JOBS_SUCCESS, payload: data });
    } catch (error) {
      dispatch({ type: FETCH_JOBS_FAILURE, payload: error.message });
    }
  };
};

export const fetchCompanyJobs = (company) => {
  return async (dispatch) => {
    dispatch({ type: FETCH_JOBS_REQUEST });

    try {
      const response = await fetch(
        `https://strive-benchmark.herokuapp.com/api/jobs?company=${company}`
      );
      if (!response.ok) throw new Error("Errore nella richiesta");

      const { data } = await response.json();
      dispatch({ type: FETCH_JOBS_SUCCESS, payload: data });
    } catch (error) {
      dispatch({ type: FETCH_JOBS_FAILURE, payload: error.message });
    }
  };
};
