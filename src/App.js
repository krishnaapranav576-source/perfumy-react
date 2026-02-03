import Navbar from "./component/Navbar"
import Search from "./component/search"
import Products from "./component/product"
import About from "./component/Aboutus"
import Footer from "./component/footer"

function App(){
    return(
        <div><Navbar></Navbar>
    <Search></Search>
    <Products></Products>
    <About></About>
    <Footer></Footer></div>
    )
}
export default App