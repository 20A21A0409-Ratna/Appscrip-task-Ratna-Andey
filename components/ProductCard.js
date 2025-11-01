export default function ProductCard({ product }) {
  return (
    <article className='product-card' aria-labelledby={`title-${product.id}`}>
      <div className='img-wrap'>
        <img src={product.image} alt={product.title} loading='lazy' />
      </div>
      <div className='card-body'>
        <h3 id={`title-${product.id}`} className='product-title'>{product.title}</h3>
        <p className='product-price'>${product.price}</p>
        <p className='product-category'>{product.category}</p>
        <button className='btn-add' aria-label={`Add ${product.title} to cart`}>Add to Cart</button>
      </div>
    </article>
  )
}
