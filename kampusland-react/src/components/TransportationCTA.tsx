import React, { useMemo } from 'react'

const TransportationCTA: React.FC = () => {
  const items = useMemo(() => ([
    'Case Management Visits',
    'Chemotherapy',
    'Counseling Services',
    'Dialysis',
    'Diagnostic Assessments',
    'Doctor Visits',
    'Hospital Discharge',
    'Medication Management',
    'Mental Health Services',
    'Pharmacy Prescription Pick-ups',
    'Physical Therapy',
    'Rehabilitation & Recovery',
    'Substance Abuse Services',
    'Therapy Sessions',
    'Transferring of Hospital Facilities',
  ]), [])

  return (
    <section>
      <div className="container" style={{ padding: '28px 0' }}>
        <div className="card" style={{ borderColor: 'var(--green)' }}>
          <div className="card-body">
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div className="stack">
                <h3 className="h2">Our transportation service is FREE to Medicaid beneficiaries.</h3>
                <p className="sub">Health Services and Pharmacy rides to and from destinations for, but not limited to, the following:</p>
              </div>
              <div className="row">
                <a href="tel:+15134403940"><button className="btn outline" type="button">📞 Call PCS</button></a>
                <a href="#forms"><button className="btn primary" type="button">🧭 Get a Ride</button></a>
              </div>
            </div>
            <div className="list">
              {items.map((t) => (
                <div className="li" key={t}>
                  <span className="check">✔</span>
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TransportationCTA
