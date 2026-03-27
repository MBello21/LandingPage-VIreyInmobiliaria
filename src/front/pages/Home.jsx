import { useEffect } from "react"
import { HeroLeft } from "../Components/Hero/HeroLeft/HeroLeft"
import { HeroRight } from "../Components/Hero/HeroRight/HeroRight"
import { Services } from "../Components/InmoSevices/Services"
import { getData } from "../Services/APIServices"

export const Home = () =>{
    const obtenerDatos = async()=>{
        const response = await getData()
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