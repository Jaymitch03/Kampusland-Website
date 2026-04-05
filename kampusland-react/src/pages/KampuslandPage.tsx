import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import TransportationCTA from '../components/TransportationCTA'
import NEMTInfo from '../components/NEMTInfo'
import AdultForm from '../components/forms/AdultForm'
import ChildForm from '../components/forms/ChildForm'
import Footer from '../components/Footer'

const KampuslandPage: React.FC = () => {
  return (
    <div className="kl-root">
      <Header />
      <main>
        <Hero />
        <TransportationCTA />
        <NEMTInfo />
        <section className="container" id="forms">
          <div className="stack mb-24">
            <h2 className="h2">Kampusland Signup Form</h2>
            <p className="sub">
              If signing up for personal services fill out the <strong style={{color:'var(--green)'}}>green form</strong>.
              If signing up a child, fill out the <strong style={{color:'var(--sky)'}}>blue form</strong>.
            </p>
          </div>
          <div className="grid grid-2 gap-6">
            <AdultForm />
            <ChildForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default KampuslandPage
