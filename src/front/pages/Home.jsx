import { useEffect } from "react"
import { HeroLeft } from "../Components/Hero/HeroLeft/HeroLeft"
import { HeroRight } from "../Components/Hero/HeroRight/HeroRight"
import { Services } from "../Components/InmoSevices/Services"
import { getData } from "../Services/APIServices"
import useGlobalReducer from "../Hooks/useGlobalReducer.js"

export const Home = () =>{
    const {store,dispatch} = useGlobalReducer()

    console.log(store.destacados)
    const obtenerDatos = async()=>{
        const response = await getData(dispatch)
        console.log(response);
    }
    useEffect(()=>{
        obtenerDatos()
    },[])
    return(
        <>
            <div className="container-fluid">
                <div className="row">
                    <HeroLeft className="col-6"/>
                    <HeroRight className="col-6"/>
                </div>
                
            </div>
            <Services/>
        </>
    )
}