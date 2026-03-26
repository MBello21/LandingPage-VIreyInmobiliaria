import { HeroLeft } from "../Components/Hero/HeroLeft/HeroLeft"
import { HeroRight } from "../Components/Hero/HeroRight/HeroRight"

export const Home = () =>{
    return(
        <div className="hero">
            <HeroLeft/>
            <HeroRight/>
        </div>
    )
}