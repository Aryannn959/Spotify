import { useReducer } from "react";
import { spotifyContext } from "./spotifyContext.js";
function SpotifyContextProvider({ children, initialState, reducer }) {
    const [state, dispatch] = useReducer(reducer, initialState)
  return (
    <spotifyContext.Provider value={{...state, dispatch}}>
      {children}
    </spotifyContext.Provider>
  );
}
export default SpotifyContextProvider;
