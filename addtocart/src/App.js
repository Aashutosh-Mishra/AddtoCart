import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Shop from './components/Shop'
import Cart from './components/Cart'
import './App.css'

const App = () => {
  const[cart, setCart]= useState([]);
  const [warning, setWarning] = useState(false);
  const[show , setShow] = useState(true);

  function handleClick(item) {
    console.log(item);
    let isPresent = false;
    cart.forEach((product)=>{
      if(item.id === product.id){
        isPresent= true;
      }
    })
    if(isPresent){
      // alert("Item already in cart")
      setWarning(true);
      setTimeout(()=>{
        // alert(false)
        setWarning(false);
      },2000);
      return;
    }
    setCart([...cart, item])

  }

  return (
    <div>
      <Navbar size={cart.length} setShow={setShow}/>
      {show ? <Shop handleClick={handleClick}/> : 
      <Cart cart={cart} setCart={setCart}/> } 
      
      {warning && <div className='warning'>Item already in cart</div>}
    </div>
  )
}

export default App