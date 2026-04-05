import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import TransportationCTA from '../components/TransportationCTA'
import NEMTInfo from '../components/NEMTInfo'
import AdultForm from '../components/forms/AdultForm'
import ChildForm from '../components/forms/ChildForm'
import Footer from '../components/Footer'

const Section: React.FC<{ title: string }> = ({ title, children }) => (
  <section className="container" style={{ padding: '20px 0' }}>
    <h2 className="h2" style={{ marginBottom: 8 }}>{title}</h2>
    <div>{children}</div>
  </section>
)

const Playground: React.FC = () => {
  return (
    <div className="kl-root">
      <Header />
      <main>
        <Section title="Hero"><Hero /></Section>
        <Section title="Transportation CTA"><TransportationCTA /></Section>
        <Section title="NEMT Info"><NEMTInfo /></Section>
        <Section title="Adult Form"><div className="container"><AdultForm /></div></Section>
        <Section title="Child Form"><div className="container"><ChildForm /></div></Section>
      </main>
      <Footer />
    </div>
  )
}

export default Playground
