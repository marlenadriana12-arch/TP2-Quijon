import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";

const PRODUCTS_API_URL =
  import.meta.env.VITE_API_URL || "/api/products";

export default function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setStatus("loading");

      try {
        const response = await fetch(PRODUCTS_API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`La API respondió con estado ${response.status}.`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("La respuesta de la API no es una lista de productos.");
        }

        setProducts(data);
        setStatus("ready");
      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }

        console.error("No se pudo cargar el catálogo.", error);
        setStatus("error");
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [retryCount]);

  return (
    <>
      <section className="hero">
        <div className="hero__copy">
          <span className="eyebrow">Todo lo que buscás, en un solo lugar</span>
          <h1>Pequeños hallazgos, grandes sonrisas.</h1>
          <p>
            Explorá nuestra selección de productos para hacer más lindo tu día.
          </p>
          <a className="button button--primary" href="#catalogo">
            Explorar catálogo <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero__art" aria-hidden="true">
          <span className="hero__sparkle hero__sparkle--one">✳</span>
          <span className="hero__sparkle hero__sparkle--two">✦</span>
          <span className="hero__bag">🛍️</span>
          <span className="hero__note">Elegí algo<br />para vos</span>
        </div>
      </section>

      <section className="catalog" id="catalogo">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Nuestra selección</span>
            <h2>Catálogo de productos</h2>
          </div>
          <span className="catalog-count" aria-live="polite">
            {status === "ready"
              ? `${products.length} productos`
              : status === "loading"
                ? "Cargando..."
                : "No disponible"}
          </span>
        </div>
        {status === "loading" && (
          <p className="catalog-message" role="status">
            Cargando productos...
          </p>
        )}
        {status === "error" && (
          <div className="catalog-message" role="alert">
            <p>No pudimos cargar los productos. Revisá tu conexión e intentá de nuevo.</p>
            <button
              className="button button--primary"
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Reintentar
            </button>
          </div>
        )}
        {status === "ready" && (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
