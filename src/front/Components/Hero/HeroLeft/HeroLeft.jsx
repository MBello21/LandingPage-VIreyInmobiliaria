import './HeroLeft.css'
export const HeroLeft = () =>{
    return(
        <div className="hero-left col-12 col-md-6">
            <p className='hero-eyebrow fw-bolder'>El Puerto de santa maría · Cádiz</p>
            <h1 className='hero-title'>
                Tu hogar
                <br/> en el  
                <em> sur</em> 
                <br/> empieza aquí
            </h1>
            <p className="hero-subtitle">Compra, vende o alquila con el equipo inmobiliario de referencia en El Puerto de Santa María. Más de 15 años, cientos de familias</p>
            <div className='d-flex'>
                <div className='me-5'>
                    <h3 className='stat-num'>+500</h3>
                    <p className='stat-label'>Operaciones</p>
                </div>
                <div className='me-5'>
                    <h3 className='stat-num'>15</h3>
                    <p className='stat-label'>Años de experiencia</p>
                </div>
                <div className='me-5'>
                    <h3 className='stat-num'>24h</h3>
                    <p className='stat-label'>Respuesta garantizada</p>
                </div>
            </div>
            <p className='hero-scroll mt-2'>Explora propiedades</p>
        </div>
    )
}