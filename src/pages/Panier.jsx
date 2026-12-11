import LignePanier from "../components/LignePanier"
import { usePanier } from "../context/PanierContext"


function Panier() {
    const { panier, vider } = usePanier()

    return (
        <>
            <ul>
                {panier.map((p) => <LignePanier key={p.id} produit={p}/>)}
            </ul>
            <button onClick={() => vider()} >vider</button>
            <p>total:{panier.reduce((acumul, p) => acumul + p.prix * p.quantiter, 0)}</p>
        </>
    )


}
export default Panier