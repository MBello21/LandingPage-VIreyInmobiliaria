import { createContext, useContext } from "react";

const StoreContext = createContext()
export default function useGlobalReducer() {
    const { dispatch, store } = useContext(StoreContext)
    return { dispatch, store };
}