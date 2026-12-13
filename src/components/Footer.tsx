export function SocialLinks() {
  return <div className="links">
    <a href="https://github.com/Surge-Tech">GitHub</a>
    <a href="https://ko-fi.com/surgetech">Ko-fi</a>
  </div>
}

export default function Footer() {
  return <footer className="wrap">
    <span>© {new Date().getFullYear()} Nata’ani Bitselley-Romo</span>
    <SocialLinks />
  </footer>
}
