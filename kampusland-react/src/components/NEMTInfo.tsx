import React from 'react'

const NEMTInfo: React.FC = () => {
  return (
    <section>
      <div className="container" style={{ padding: '8px 0 28px' }}>
        <div className="grid grid-2">
          <div className="stack" style={{ gap: 12 }}>
            <h2 className="h2">FREE Non‑Emergency Medical Transportation</h2>
            <p className="sub">
              Primary Care Solutions offers reliable rides to and from health‑related appointments and pharmacy pick‑ups.
              Medicaid beneficiaries pay no out‑of‑pocket costs for these services.
            </p>
            <p className="sub">
              NEMT is ideal when you need safe, on‑time transportation for non‑life‑threatening needs. When your next visit is scheduled,
              consider using Primary Care Solutions for a smooth trip.
            </p>
            <p className="sub">
              You can call directly or ask a caseworker, caregiver, provider’s office, therapist, friend, or family member to request a ride.
              Please be ready at pickup time for efficient transport to and from your destination.
            </p>
          </div>
          <div>
            <div className="card">
              <div className="form-title">Questions? We can help.</div>
              <div className="card-body stack" style={{ gap: 10 }}>
                <div className="row"><span>📞</span><span>(513) 440-3940</span></div>
                <div className="row"><span>✉️</span><span>info@primarycaresolutions.org</span></div>
                <div className="sub" style={{ fontSize: 13 }}>Hours: Monday – Friday, 9:00 AM – 5:00 PM</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default NEMTInfo
