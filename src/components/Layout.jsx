import { Outlet } from "react-router"
import { usePanier } from '../context/PanierContext'
import { Link } from "react-router"

function Layout() {
    const { panier, vider, } = usePanier()

    return (
        <>

            <nav>
                <Link to="/">Accueil</Link>
                |
                <Link to="/catalogue">Catalogue</Link>
                |
                <Link to="/panier">🛒</Link> {panier.reduce((som, p) => som + p.quantiter, 0)} <button onClick={vider}>vider</button>
            </nav>

            <main>
                <Outlet />
            </main>

            <footer>la bouboutiqueee</footer>
        </>
    )
}
export default Layout