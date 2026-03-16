import { useState } from 'react'
import Navbar from './composant/Navbar';
import Footer from './composant/Footer';
import Hero from './composant/Hero';
import Produits from './composant/Produit';
import About from './composant/About';
import Users from './composant/User';


const App = () => {
  const [ouvert, setOuvert] = useState(false) 

return(
    
<>
  <div className='lock'>
<Navbar setOuvert={setOuvert} ouvert={ouvert}/>
{ouvert ?(<About/>):""}
<Hero/>
<Produits/>
<Users/>
<main>



    
    </main>

    <Footer/>
     </div>
    </>
 
  )
}

export default App