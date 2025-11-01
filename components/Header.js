/* header component - simple nav and search (kept minimal) */
export default function Header() {
  return (
    <header className='site-header'>
      <div className='container header-inner'>
        <div className='brand'><a href='/'>ShopDemo</a></div>
        <form className='search' role='search' onSubmit={(e)=>e.preventDefault()}>
          <input placeholder='Search products...' aria-label='Search products' />
          <button type='submit'>Search</button>
        </form>
        <nav className='nav'>
          <a href='#cart'>Cart</a>
          <a href='#account'>Account</a>
        </nav>
      </div>
    </header>
  )
}
