import React from "react";
import "../App.css";

export default function Produits() {

  const produits = [
{ 
    id: 1, 
    nom: "iPhone 14", 
    categorie: "Smartphone", 
     prix: 650000, 
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300" 
    },
    { 
      id: 2, 
      nom: "Samsung Galaxy S23", 
      categorie: "Smartphone", 
      prix: 550000, 
      image: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=300" 
    },
    { 
      id: 3, 
      nom: "Xiaomi Redmi Note", 
      categorie: "Smartphone", 
      prix: 180000, 
      image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300" 
    },
    { 
      id: 4, 
      nom: "iPhone 13", 
      categorie: "Smartphone", 
      prix: 520000, 
      image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=300" 
    },
    { 
      id: 5, 
      nom: "Samsung Galaxy A54", 
      categorie: "Smartphone", 
      prix: 250000, 
      image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300" 
    },
  ];

  return (
    <div className="produits">
      {produits.map((produit) => (
        <div key={produit.id} className="carte-produit">
          <img src={produit.image} alt={produit.nom} />
          <h3>{produit.nom}</h3>
          <p className="categorie">{produit.categorie}</p>
          <p className="prix">{produit.prix} FCFA</p>
          <button className="btn-acheter">Acheter</button>
        </div>
      ))}
    </div>
  );
}