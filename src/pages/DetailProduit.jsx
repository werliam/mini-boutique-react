import { useParams } from 'react-router'
import { usePanier } from '../context/PanierContext'
import produits from '../data/produits'

function DetailProduit() {
    const { id } = useParams() // li url
    const produit = produits.find((p) => p.id === Number(id)) //trouve le produit de url
    const { ajouterUn } = usePanier() 

    if (!produit) return <p>Produit introuvable</p>

    return (
        <>
            <h1>{produit.nom}</h1>
            <p>{produit.prix} $</p>
            <button onClick={() => ajouterUn(produit)}>Ajouter au panier</button>
        </>
    )
}
export default DetailProduit