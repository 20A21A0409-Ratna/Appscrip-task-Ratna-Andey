export default function Footer() {
  return (
    <footer className='site-footer'>
      <div className='container'>
        <p>© {new Date().getFullYear()} ShopDemo. Built for Appscrip task.</p>
        <nav aria-label='Footer links'>
          <a href='#about'>About</a>
          <a href='#terms'>Terms</a>
          <a href='#privacy'>Privacy</a>
        </nav>
      </div>
    </footer>
  )
}
