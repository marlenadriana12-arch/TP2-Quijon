import { Link } from "react-router-dom";
import { formatPrice } from "../data/products.js";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link
        className={`product-art product-art--${product.color}`}
        to={`/productos/${product.id}`}
        aria-label={`Ver detalle de ${product.name}`}
      >
        <span className="product-art__emoji" aria-hidden="true">
          {product.emoji}
        </span>
        <span className="product-art__category">{product.category}</span>
      </Link>
      <div className="product-card__body">
        <h3>
          <Link to={`/productos/${product.id}`}>{product.name}</Link>
        </h3>
        <p>{product.description}</p>
        <div className="product-card__footer">
          <strong>{formatPrice(product.price)}</strong>
          <Link
            className="text-link"
            to={`/productos/${product.id}`}
            aria-label={`Ver detalle de ${product.name}`}
          >
            Ver detalle <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
