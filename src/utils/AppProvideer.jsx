import React, { useState } from 'react'
import { AppContext } from './AppContext';

const AppProvideer = ({children}) => {
   const [cart, setCart] = useState([]);

   const addToCart = (products) =>{
     setCart((initialCart) =>{
        const existingCart = initialCart.find((e) => e.id === products.id);
        if(existingCart){
            return initialCart.map((e)=>
               e.id === products.id ? {...e, quantity: e.quantity + 1} : e
            );
        }
        return [...initialCart, {...products, quantity: 1}]
     });
   }
    
    
  return (
    <AppContext.Provider value={{cart, addToCart}}>
        {children}
    </AppContext.Provider>
  )
}

export default AppProvideer
