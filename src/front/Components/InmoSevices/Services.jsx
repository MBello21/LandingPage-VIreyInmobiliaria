import { CardServices } from '../CardServices/CardServices'
import './Services.css'


export const Services = () =>{
    return(
        <div className="container-fluid services">
            <p className='services-label'>Nuestros servicios</p>
            <div className="d-flex align-items-center row">
                <h2 className='services-title col-12 col-md-6'>Todo lo que<br/> necesitas en <em>una sola</em> agencia.</h2>
                <button className="btn-services col-12 col-md-6 text-end">
                    Ver propiedades
                    <i className="fa-solid fa-arrow-right-long align-middle ms-1"></i>
                </button>
            </div>
            <CardServices/>
        </div>
    )
}