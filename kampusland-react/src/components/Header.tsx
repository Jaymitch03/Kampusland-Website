import React from 'react'

const Header: React.FC = () => {
  return (
    <header>
      <div className="container h-row">
        <div className="row">
          <img
            className="logo"
            alt="Kampusland logo"
            src="/src/assets/kampusland-logo.png"
          />
          <nav className="pills" aria-label="Top navigation">
            <span className="pill">HOME</span>
            <span className="pill">OHIO</span>
            <span className="pill">NORTH CAROLINA</span>
            <span className="pill">ABOUT PCS</span>
            <span className="pill">MAKE A PAYMENT</span>
          </nav>
        </div>
        <div className="row">
          <button className="btn outline" type="button">Employee Log In</button>
        </div>
      </div>
    </header>
  )
}

export default Header
