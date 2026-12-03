import { Link, Route, Routes } from "react-router-dom";
import CatalogPage from "./pages/CatalogPage.jsx";
import ProductDetailPage from "./pages/ProductDetailPage.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="TiendaSimple, inicio">
          <span className="brand__icon" aria-hidden="true">✳</span>
          <span>Tienda<span className="brand__light">Simple</span></span>
        </Link>
        <nav aria-label="Navegación principal">
          <Link to="/">Catálogo</Link>
          <span className="header-note">Una tienda hecha con cariño</span>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/productos/:productId" element={<ProductDetailPage />} />
          <Route path="*" element={<ProductDetailPage />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <Link className="brand brand--footer" to="/">
          <span className="brand__icon" aria-hidden="true">✳</span>
          <span>Tienda<span className="brand__light">Simple</span></span>
        </Link>
        <p>Un catálogo simple para encontrar algo especial.</p>
        <span>© 2026 TiendaSimple</span>
      </footer>
    </div>
  );
}
