import Head from 'next/head'
import Header from '../components/Header'
import Filters from '../components/Filters'
import ProductGrid from '../components/ProductGrid'
import Footer from '../components/Footer'

export default function Home({ products, categories }) {
  return (
    <>
      <Head>
        <title>Product Listing Page - Appscrip Task</title>
        <meta name="description" content="Browse products with filters. Demo PLP using Next.js SSR." />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context":"https://schema.org",
            "@type":"ItemList",
            "itemListElement": products.slice(0,10).map((p, i) => ({
              "@type":"ListItem",
              "position": i+1,
              "url": `https://fakestoreapi.com/products/${p.id}`,
              "name": p.title
            }))
          })
        }} />
      </Head>
      <Header />
      <main className='main-content'>
        <aside className='sidebar'>
          <Filters categories={categories} />
        </aside>
        <section className='listing'>
          <div className='listing-header'>
            <h1>Products</h1>
            <p className='summary'>{products.length} results</p>
          </div>
          <ProductGrid products={products} />
        </section>
      </main>
      <Footer />
    </>
  )
}

export async function getServerSideProps() {
  try {
    const res = await fetch('https://fakestoreapi.com/products')
    const data = await res.json()
    const categories = Array.from(new Set(data.map(p => p.category)))
    return {
      props: {
        products: data,
        categories
      }
    }
  } catch (err) {
    return {
      props: {
        products: [],
        categories: []
      }
    }
  }
}
