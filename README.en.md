[Français](README.md)

# React Mini Boutique

An online store featuring product catalog display, product detail view, persistent shopping cart, and navigation management.

## Context

**Course**: Cadriciel Web côté client (React)  
**Session**: Fall 2026  
**Institution**: Collège Ahuntsic (AEC Web Programming)

**Team Work**: Full implementation by William (60%).  
**Professor's Base**: Base structure and partial components (40%).

## Features

- Home page
- Product catalog
- Product detail view
- Persistent shopping cart (Context API + localStorage)
- 404 page

## Technologies

- React 19
- Vite
- React Router
- Context API

## Running the Project

```bash
npm install
npm run dev
```

The server starts in `code/` (code is at the repository root).

## Structure

```
├── public/          # Static files
├── src/
│   ├── components/  # Reusable components
│   ├── context/     # PanierProvider and cart logic
│   ├── data/        # Product data
│   ├── hooks/       # Custom hooks
│   ├── pages/       # Main pages (home, catalog, detail, cart)
│   ├── App.jsx      # Main component
│   └── main.jsx     # Entry point
└── index.html
```

## License

MIT – see the [LICENSE](LICENSE) file.

## Author

William Duplessis