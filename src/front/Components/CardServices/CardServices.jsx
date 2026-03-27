import './CardServices.css'

export const CardServices = () =>{
    return(
        <div className='container-fluid mt-4'>
            <div className='row'>
                <div className='col-12 services-card__first'>
                    <p className='number font-family'>01</p>
                    <h3 className='card-title'>Compra</h3>
                    <p className='card-description'>Te acompañamos desde la busqueda hasta la firma. Gestión completa del proceso sin sorpresa.</p>
                    <p className='card-subtitle'>Residencial · lujo</p>
                </div>
                <div className='col-3 col-md-12 services-card'>
                    <p className='number font-family'>02</p>
                    <h3 className='card-title'>Venta</h3>
                    <p className='card-description'>Valoramos tu inmueble al precio justo y encontramos al comprador ideal. Máxima visibilidad.</p>
                    <p className='card-subtitle'>Rápido · Eficaz</p>
                </div>
                <div className='col-3 col-md-12  services-card'>
                    <p className='number font-family'>03</p>
                    <h3 className='card-title'>Alquiler</h3>
                    <p className='card-description'>Propietarios e inquilinos: gestionamos todo el proceso con garantias para ambas partes</p>
                    <p className='card-subtitle'>Larga · corta estancia</p>
                </div>
                <div className='col-3 col-md-12  services-card'>
                    <p  className='number font-family'>04</p>
                    <h3 className='card-title'>Comercial</h3>
                    <p className='card-description'>Locales, oficinas y naves. Espacios para negocios en las mejores ubicaciones de la zona.</p>
                    <p className='card-subtitle'>Oficinas · locales</p>
                </div>
            </div>
        </div>
    )
}