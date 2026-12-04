import './App.css';
import Layout from '../layout/layout';
import Productos from '../Productos/Productos'
import FormularioContainer from '../FormularioContainer/FormularioContainer';
import { Routes, Route } from 'react-router-dom';
import Directorio from '../Directorio/Directorio';
import DetalleItem from '../DetallesItems/DetallesItems';
import Cart from '../Cart/Cart';
import Gestion from '../Gestion/Gestion';
import Login from '../Login/Login';
import Inicio from '../Inicio/Inicio';
import ProtectedRoute from '../ProtectedRoute/ProtectedRoute';
function App () {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path='/componentes/Inicio' element={<Inicio/>}/>
                <Route path='/' element={<Inicio/>}/>
                <Route path="/componentes/Productos" element={<Productos 
                                                    Mensaje={'SELECCIONA UNO DE NUESTROS DESARROLLOS SEGUN TUS NECESIDADES'}/>}/>
                <Route path="/componentes/Directorio" element={<Directorio
                                                    Mensaje={'NUESTRO DIRECTORIO'}/>}/>
                <Route path="/componentes/FormularioContainer" element={<FormularioContainer
                                                Mensaje={'AGREGAR NUEVO PRODUCTO'}/>}/>
                <Route path="/componentes/DetallesItems/:id" element={<DetalleItem />}/>
                <Route path="/componentes/Cart" element={<Cart />}/>
                <Route path='/Gestion' element={<ProtectedRoute rolesPertmitidos={['admin']}>
                <Gestion/>
                </ProtectedRoute>}/>
                <Route path='/Login' element={<Login/>}/>
                
            </Route>
        </Routes>);
}
export default App;
