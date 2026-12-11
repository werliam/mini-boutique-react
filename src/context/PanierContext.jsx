import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
const PanierContext = createContext(null)


export function PanierProvider({ children }) {
    const [panier, setPanier] = useLocalStorage('panier', [])

    function ajouterUn(produit) {
        if (panier.map((p) => p.id).includes(produit.id)) {
            const panierTemporair = panier.map((p) => p.id === produit.id ? { ...p, quantiter: p.quantiter + 1 } : p)
            setPanier(panierTemporair)
        } else {
            const copiePoduit = { ...produit, quantiter: 1 }
            setPanier((ancienpanier) => [...ancienpanier, copiePoduit])
        }
        // setPanier((ancien) => [...ancien, produit])
    }

    function retirerUn(produit) {
        if (produit.quantiter <= 1) {
            retirer(produit)
            return;
        }

        const panierTemporair = panier.map((p) => p.id === produit.id ? { ...p, quantiter: p.quantiter - 1 } : p)
        setPanier(panierTemporair)
    }

    function vider() {
        setPanier([])
    }

    function retirer(produit) {
        setPanier((oldpanier) => oldpanier.filter((p) => p.id !== produit.id))
    }


    return (
        <PanierContext.Provider value={{ panier, ajouterUn, retirerUn, vider, retirer }}>
            {children}
        </PanierContext.Provider>
    )
}




export function usePanier() {
    const contexte = useContext(PanierContext)
    if (!contexte) throw new Error("usePanier doit être dans un PanierProvider")
    return contexte
}