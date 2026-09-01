import '../styles/globals.css'
import Link from 'next/link'

export default function App({ Component, pageProps }) {
  return (
    <div>
      <header className="topbar">
        <div className="brand">دنیای کتاب | Donyaye Ketab</div>
        <nav className="nav">
          <Link href="/">خانه</Link>
          <Link href="/books">کتاب‌ها</Link>
          <Link href="/categories">دسته‌بندی‌ها</Link>
          <Link href="/about">درباره ما</Link>
          <Link href="/contact">تماس</Link>
        </nav>
      </header>
      <main className="container">
        <Component {...pageProps} />
      </main>
      <footer className="footer">© 2026 دنیای کتاب</footer>
    </div>
  )
}
