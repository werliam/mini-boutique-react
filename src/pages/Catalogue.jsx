import produits from '../data/produits'
import CarteProduit from '../components/CarteProduit'



function Catalogue() {

  return (
    <>

      <h1>produits</h1>
      <ul>
        {produits.map((p) => (<CarteProduit key={p.id} produit={p} />))}
      </ul>
    </>
  )
}
export default Catalogue