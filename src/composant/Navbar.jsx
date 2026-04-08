import React from 'react'
import { Link, NavLink } from 'react-router-dom'


function Navbar (){



return(
<div className='navbar'>
  <h1>logo</h1>
   <ul className='lien'>
    <NavLink to="/">Acceuil</NavLink>
    <NavLink to="/produit">Produits</NavLink>
    <NavLink to="/Login">Se connecter</NavLink>
   </ul>

</div>


)


}
export default Navbar