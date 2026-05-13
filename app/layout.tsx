import './globals.css'

export const metadata = {
  title: 'Fran Oršanić',
  description: 'Artist & Visual Creator',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Lexend+Exa:wght@100;200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>

        <header>
          <a href="/" className="site-name">Fran Oršanić</a>
          <p className="tagline">Artist &amp; Visual Creator</p>
        </header>

        {children}

        <footer>
          <a href="https://www.instagram.com/mistermyao/" target="_blank" className="footer-link">Instagram</a>
          <a href="https://www.youtube.com/@tripdespider3016" target="_blank" className="footer-link">YouTube</a>
          <a href="https://www.imdb.com/name/nm11271789/" target="_blank" className="footer-link">IMDb</a>
        </footer>

      </body>
    </html>
  )
}