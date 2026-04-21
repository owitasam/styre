const reducer = (state = { isLoading: true, posts: [] }, action) => {
  switch (action.type) {
    case "FETCH_ALL":    
      return {
        ...state,
        isLoading: false,
        posts: action.payload
      };
    case "CREATE":
      return {
        ...state,
        posts: [...state.posts, action.payload]
      };  
    default:
      return state;
  }
};

export default reducer; 