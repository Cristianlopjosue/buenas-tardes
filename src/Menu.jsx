import './1.css'
function Menu(){
    return(
    <div className="Nav">
    <nav class="navbar bg-primary" data-bs-theme="dark">
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
            <div class="container-fluid">
                <a class="navbar-brand" href="#">Menu</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav">
                    <li class="nav-item">
                    <a class="nav-link active" aria-current="page" href="#"><a>Bienvenido al menu porfavor selecciona una opcion  ----------------------------------></a></a>
                    </li>
                    <li class="nav-item">
                    <a class="nav-link active" aria-current="page" href="#">Componente1</a>
                    </li>
                    <li class="nav-item">
                    <a class="nav-link" href="#">Componente2</a>
                    </li>
                </ul>
                </div>
            </div>
            </nav>
    </nav>
    </div>
    );
}
export default Menu;