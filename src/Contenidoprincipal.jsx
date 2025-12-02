import { BrowserRouter, Route } from "react-router-dom";
import Comp1 from "./Comp1.jsx";
function Contenidofinal(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/Comp1" element={<Comp1></Comp1>}></Route>
            </Routes>
        </BrowserRouter>
    );
}
export default Contenidofinal;