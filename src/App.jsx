import {Navigate,Routes, Route,} from 'react-router-dom'
import {ItemListContainer} from './Components/ItemListContainer/ItemListContainer.jsx'
import {ItemDetailContainer} from './Components/ItemDetailContainer/ItemDetailContainer.jsx'
import {CartView} from './Components/Cart/CartView.jsx'
import {ProductFormContainer} from "./Components/AdminComponents/ProductForm/ProductFormContainer.jsx"
import {ProdUpdateFormContainer} from "./Components/AdminComponents/ProductForm/ProdUpdateFormContainer.jsx"
import { ProdDeleteFormContainer } from './Components/AdminComponents/ProductForm/ProdDeleteFormContainer.jsx'
import { Dashboard } from "./Components/AdminComponents/Dashboard/Dashboard.jsx"
import {ProductSuccess} from "./Components/AdminComponents/Product.Success.jsx"
import { PublicLayout } from './layouts/PublicLayout.jsx'
import { AdminLayout } from "./layouts/AdminLayout.jsx"
import { Login } from './Components/Login/Login.jsx'
import { ProtectedRoute } from './Components/ProtectedRoute/ProtectedRoute.jsx'
import { Helmet } from 'react-helmet-async';
import {About} from './Components/About/About.jsx'
import './App.css'


function App() {

  return (
    <>
       <Helmet>
        <title>Inicio | Oniric Moda</title>
        <meta name="description" content="Bienvenido a nuestra tienda online." />
      </Helmet>

      <main>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<ItemListContainer />} />
            <Route path="/Cart" element={<CartView />} />
            <Route path="/product/:id" element={<ItemDetailContainer />} />
            <Route path="/category/:category" element={<ItemListContainer />} />
            <Route path="/About" element={<About />} />
          </Route>
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element= {
            <ProtectedRoute>
              <AdminLayout/>
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to={"dashboard"}/>}/>
            <Route path='dashboard' element={<Dashboard />} />
            <Route path="products/new" element={<ProductFormContainer/>}/>
            <Route path="products/update" element={<ProdUpdateFormContainer/>}/>
            <Route path="products/delete" element={<ProdDeleteFormContainer/>}/>
       
            <Route path="products/success/:id" element={<ProductSuccess/>}/>
          </Route>
        </Routes>
      </main>
      </>
  )
}

export default App
