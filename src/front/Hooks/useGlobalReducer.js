import { useContext } from "react"
import { StoreContext } from "../Context/StoreContext"

export default function useGlobalReducer() {
    const {dispatch , store}= useContext(StoreContext)
    return {dispatch,store }
}