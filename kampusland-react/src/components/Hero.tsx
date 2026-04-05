import React from 'react'

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="container" style={{ padding: '40px 20px' }}>
        <div className="grid grid-2" style={{ alignItems: 'center' }}>
          <div>
            <p className="sub" style={{ textTransform: 'uppercase', letterSpacing: 0.6, fontWeight: 700, color: '#0b6a36' }}>Kampusland Signup</p>
            <h1 className="h1">Sign Up For Services</h1>
            <p className="sub">Begin Your New Journey Today</p>
            <div className="row" style={{ marginTop: 16 }}>
              <a href="#adult"><button className="btn primary">Adult Services →</button></a>
              <a href="#children"><button className="btn outline">Children's Services →</button></a>
            </div>
          </div>
          <div>
            <div className="media">
              <img
                alt="Two friends with a tablet"
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
