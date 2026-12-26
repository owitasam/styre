const initialState = { isLoading: true, posts: [], error: null };

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, isLoading: true, error: null };
    case "FETCH_ALL":
      return {
        ...state,
        isLoading: false,
        posts: action.payload,
        error: null,
      };
    case "FETCH_ERROR":
      return { ...state, isLoading: false, error: action.payload };
    case "CREATE":
      return {
        ...state,
        posts: [...state.posts, action.payload],
        error: null,
      };
    default:
      return state;
  }
};

export default reducer;
