import { usePanier } from "../context/PanierContext"


function LignePanier({ produit, }) {
    const { ajouterUn, retirerUn, retirer } = usePanier()
    return (
        <li>
            {produit.nom} : {produit.prix} $
            quantiter :
            <button onClick={() => ajouterUn(produit)}>+</button>
            {produit.quantiter}
            <button onClick={() => retirerUn(produit)}>-</button>
            <button onClick={() => retirer(produit)}>retirer tout</button>
        </li>
    )

}

export default LignePanier