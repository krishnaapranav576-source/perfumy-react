//PRoducts comp

import one from "../assets/images/one.jpg"
import two from "../assets/images/two.jpg"
import three from "../assets/images/three.jpg"

function Products() {
  return (
    <div className="Products">
      <div className="box">
        <img src={one} alt="one"></img>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore explicabo saepe nulla eius, vel itaque!</p>
      </div>
      <div className="box">
        <img src={two} alt="two"></img>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore explicabo saepe nulla eius, vel itaque!</p>
      </div>
      <div className="box">
        <img src={three} alt="three"></img>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore explicabo saepe nulla eius, vel itaque!</p>
      </div>

    </div>
  )
}
export default Products