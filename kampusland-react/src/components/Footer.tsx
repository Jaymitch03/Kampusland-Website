import React from 'react'

const Footer: React.FC = () => {
  const year = new Date().getFullYear()
  return (
    <footer>
      <div className="container">
        <div className="footer-row">
          <div className="row">
            <img
              className="logo"
              alt="Kampusland logo"
              src="/src/assets/kampusland-logo.png"
            />
            <span>© {year} Primary Care Solutions</span>
          </div>
          <nav className="footer-links">
            <a href="#adult">Adult Services</a>
            <a href="#children">Children's Services</a>
            <a href="#forms">Sign Up</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}

export default Footer
