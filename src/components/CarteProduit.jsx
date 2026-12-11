import { usePanier } from "../context/PanierContext"
import { Link } from 'react-router'


function CarteProduit({ produit }) {
    const {ajouterUn} = usePanier()

    return (

        <li>
            <Link to={"/produit/" + produit.id}> {produit.nom} </Link>
            <button onClick={() => ajouterUn(produit)}>ajouter</button>
        </li>
    )


}
export default CarteProduit