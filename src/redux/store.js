
import { createStore } from "redux";
import bankReducer from "./reducer";

const store = createStore(bankReducer);

// Save updated Redux state in Local Storage
store.subscribe(() => {
    const currentState = store.getState();

    localStorage.setItem("bankState", JSON.stringify(currentState));
});

export default store;
