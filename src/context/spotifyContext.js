import { createContext, useContext } from "react";

export const spotifyContext= createContext()
export const useSpotifyContext = function(){
    return(
        useContext(spotifyContext)
    )
}