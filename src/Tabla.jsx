import './1.css'
import Nombre from './Nombre';
import Footer from './footer';
import ENlaces from './Enlaces';
import Titulo from './Titulo';
import Menu from './Menu';
import Contenidofinal from './Contenidoprincipal';
function Tabla(){
    return(
        <div className='Padre'>
            <div className='Titulo'>
                <Titulo></Titulo>
            </div>
            <div className='Menu'>
                <Menu></Menu>
            </div>
            <div className='Nombre'>
                <Nombre></Nombre>
            </div>
            <div className='Contenido'>
                
            </div>
            <div className='Enlaze'>
                <ENlaces></ENlaces>
            </div>
            <div className='Pie'>
                <Footer></Footer>
            </div>
        </div>
    );
}
export default Tabla;