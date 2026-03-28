import {useReducer } from "react";
import storeReducer, {initialStore} from "../store"
import { StoreContext } from "./StoreContext";

export const StoreProvider = ({children}) =>{
    const [store, dispatch] = useReducer(storeReducer, initialStore())

    return <StoreContext.Provider value={{store, dispatch}}>
        {children}
    </StoreContext.Provider>
}
