import './HeroRight.css'

export const HeroRight = () =>{
    return(
        <div className="hero-right col-12 col-md-6">
            <div className="form-card">
                <p className="form-tag">Contancto directo</p>
                <div className=''>
                    <h2 className='form-title'>
                        Cuéntanos <br/>
                        qué buscas.
                    </h2>
                    <form action="">
                        <div class="field">
                            <label for="name" class="form-label">Nombre</label>
                            <input type="text" class="form-control" id="name" placeholder='Nombre completo'/>
                        </div>
                        <div class="field">
                            <label for="phoneNumber" class="form-label">Teléfono</label>
                            <input type="text" class="form-control" id="phoneNumber" placeholder='+34 600 000 000'/>
                        </div>
                        <div class="field">
                            <label for="phoneNumber" class="form-label">Teléfono</label>
                            <select  aria-label="Select choise">
                                <option value disabled selected>Seleccione una opción</option>
                                <option value="1">Quiero comprar una vivienda</option>
                                <option value="2">Quiero alquilar</option>
                                <option value="3">Quiero vender mi inmueble</option>
                                <option value="3">Local comercial u oficina</option>
                            </select>
                        </div>
                        <button type="submit" class="submit-btn">Quiero que me llamen</button>
                    </form>
                    <p className='form-note'>Sin compromiso · Respuesta en menos de 24 h</p>
                </div>
            </div>
        </div>
    )
}