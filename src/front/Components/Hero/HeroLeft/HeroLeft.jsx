import './HeroLeft.css'
export const HeroLeft = () =>{
    return(
        <div className="d-flex flex-column justify-content-center align-items-center" style={{width:'50%', height:'400px'}}>
            <p className='hero-eyebrow fw-bolder'>El Puerto de santa maría · Cádiz</p>
            <h1 className='hero-title'>
                Tu hogar
                <br/> en el  
                <em> sur</em> 
                <br/> empieza aquí
            </h1>
            <p className="hero-subtitle ms-3">Compra, vende o alquila con el equipo inmobiliario de referencia en El Puerto de Santa María. Más de 15 años, cientos de familias</p>
        </div>
    )
}