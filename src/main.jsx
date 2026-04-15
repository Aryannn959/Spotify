import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import {reducer} from './reducer.js'
import { initialState } from "./reducer.js";
import SpotifyContextProvider from "./context/SpotifyContextProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SpotifyContextProvider initialState={initialState} reducer={reducer} >
      <App />
    </SpotifyContextProvider>
  </StrictMode>,
);
