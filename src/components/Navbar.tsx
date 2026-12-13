import { useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

function Links() {
  return <>
    <a href="#projects">Projects</a>
    <a href="#about">About</a>
    <a href="#contact">Contact</a>
    <a className="support" href="https://ko-fi.com/surgetech">Support</a>
    <a href="/resume.pdf">Resume</a>
  </>
}

export default function Navbar() {
  const { theme, toggle } = useTheme()
  const menu = useRef<HTMLDialogElement>(null)
  return <nav className="wrap" aria-label="Main">
    <a className="brand" href="#hero">Mr. B</a>
    <div className="desktop"><Links /></div>
    <button className="theme" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        {theme === 'dark' ? <><circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></> :
          <path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>}
      </svg>
    </button>
    <a className="action" href="/tutoring/">Math tutoring</a>
    <button className="mobile" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>Menu</button>
    <dialog ref={menu} aria-label="Navigation" onClick={e => {
      if (e.target === menu.current || (e.target as Element).closest('a,button')) menu.current?.close()
    }}>
      <div>
        <button>Close menu</button>
        <a href="/tutoring/">Math tutoring</a>
        <Links />
      </div>
    </dialog>
  </nav>
}
