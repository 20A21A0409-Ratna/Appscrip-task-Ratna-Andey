import ProductCard from './ProductCard'
export default function ProductGrid({ products = [] }) {
  if (!products.length) return <div className='no-results'>No products found.</div>
  return (
    <div className='product-grid' role='list'>
      {products.map(p => (
        <div key={p.id} role='listitem'>
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  )
}
