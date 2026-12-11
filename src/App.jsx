import './App.css'

import Catalogue from './pages/Catalogue'
import Accueil from './pages/Accueil'
import DetailProduit from './pages/DetailProduit'
import Page404 from './pages/Page404'
import Panier from './pages/Panier'
import { Route, Routes } from 'react-router'

import Layout from './components/Layout'

function App() {
  return (
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Accueil />} />
          <Route path="catalogue" element={<Catalogue />} />
          <Route path="produit/:id" element={<DetailProduit />} />
          <Route path='panier' element={<Panier/>}  />
          <Route path="*" element={<Page404 />} />
        </Route>
      </Routes>
  )
}

export default App
