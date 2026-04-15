export const initialState = {
  songs: [],
  currentSong: null,
  isPlaying: false,
};

export const reducer = (state, action) => {
  switch (action.type) {
    case "SET_SONGS":
      return { ...state, songs: action.payload };
    case "PLAY_SONG":
      return {
        ...state,
        currentSong: action.payload,
        isPlaying: true,
      };
    case "PAUSE_SONG":
      return {
        ...state,
        isPlaying: false,
      };
    default:
      return state;
  }
};
