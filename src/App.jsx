import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";


import Produits from "./composant/Produit";
import PageProduit from "./Pages/PageProduit";
import Accueil from "./Pages/Accueil";
import Layout from "./composant/Layout";
import Login from "./Pages/Login";


function App() {

  const router = createBrowserRouter([
    {
      
      element: <Layout />, 
      children: [ 
        { path: "/", element: <Accueil /> },
        { path: "/produit", element: <PageProduit /> },
       { path: "/login", element: <Login /> },

      ]
    }
  ]);

  return (
  <RouterProvider router={router} />
  )
}

export default App;