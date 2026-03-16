import React from "react";

function Navbar({ouvert, setOuvert}) {

  return (
    <div className="navbar">
      <h1>Logo</h1>

      <div className="lien">
        <p>Accueil</p>
        <p>Produits</p>
        <p>Contact</p>
      </div>

      <button onClick={() => setOuvert(!ouvert)}>Login</button>
    </div>
  );
}

export default Navbar;