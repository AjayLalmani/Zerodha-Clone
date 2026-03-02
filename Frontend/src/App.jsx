import { BrowserRouter, Routes, Route } from "react-router-dom"

import Homepage from "./Landing_Page/home/Homepage"
import Signup from "./Landing_Page/signup/Signup"
import Products from "./Landing_Page/products/Products"
import Pricing from "./Landing_Page/pricing/Pricing"
import Support from "./Landing_Page/support/Support"
import About from "./Landing_Page/about/About"

import Footer from "./Landing_Page/Footer"
import Navbar from "./Landing_Page/Navbar"
import NotFound from "./Landing_Page/NotFound"
function App() {

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/pricing" element={<Pricing/>}/>
        <Route path="/support" element={<Support/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
