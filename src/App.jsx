import Header from "./components/Header"
import Footer from "./components/Footer"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Juegos from "./pages/Juegos"
import Generos from "./pages/Generos"
import Plataformas from "./pages/Plataformas"
import Error404 from "./pages/Error404"
import Torneos from "./pages/torneos"

const App = () => {
  return (
    <BrowserRouter>
    <div className="app">
      <Header/>
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/juegos" element={<Juegos />} />
          <Route path="/generos" element={<Generos />} />
          <Route path="/plataformas" element={<Plataformas />} />  
          <Route path="/torneos" element={<Torneos />} />  
          <Route path="*" element={<Error404 />} />  
      </Routes>
      <Footer/>
    </div>
    </BrowserRouter>
  )
}

export default App