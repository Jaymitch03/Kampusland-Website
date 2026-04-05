import React, { ChangeEventHandler, useMemo, useState } from 'react'

interface AdultFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  gender: string
  birthMonth: string
  birthDay: string
  birthYear: string
  country: string
  address: string
  city: string
  zip: string
  serviceType: string
  insurance: string
  delivery: string // Virtual | In Person | Hybrid
  notes: string
}

const AdultForm: React.FC = () => {
  const [data, setData] = useState<AdultFormData>({
    firstName: '', lastName: '', email: '', phone: '',
    gender: '', birthMonth: '', birthDay: '', birthYear: '',
    country: 'United States', address: '', city: '', zip: '',
    serviceType: '', insurance: '', delivery: '', notes: '',
  })

  const handleChange = <K extends keyof AdultFormData>(key: K): ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> =>
    (e) => setData((d) => ({ ...d, [key]: e.target.value as AdultFormData[K] }))

  const onSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault()
    alert('Adult form submitted. Replace with your submit handler.')
  }

  const months = useMemo(() => (
    ['January','February','March','April','May','June','July','August','September','October','November','December']
  ), [])

  const insurers = useMemo(() => (
    ['Buckeye','CareSource','Molina','United Healthcare','Amerihealth','Aetna','Ohio Rise','Humana','Anthem Blue Cross Blue Shield','Medical Mutual','Tricare East','Other Medicaid']
  ), [])

  return (
    <div id="adult" className="card border-green form--adult">
      <div className="form-title">Adult Signup Information</div>
      <div className="card-body">
        <form onSubmit={onSubmit} className="formgrid formgrid-2">
          <Field label="First name" required><input className="input" value={data.firstName} onChange={handleChange('firstName')} required /></Field>
          <Field label="Last name" required><input className="input" value={data.lastName} onChange={handleChange('lastName')} required /></Field>
          <Field label="Email" required><input className="input" type="email" value={data.email} onChange={handleChange('email')} required /></Field>
          <Field label="Phone" required><input className="input" value={data.phone} onChange={handleChange('phone')} required /></Field>
          <Field label="Gender" required>              <select className="select" value={data.gender} onChange={handleChange('gender')} required>                <option value="" disabled>Select</option>                {['Female','Male','Non-binary','Prefer not to say','Other'].map((g)=> <option key={g} value={g}>{g}</option>)}              </select>            </Field>
          <div className="formgrid" style={{ gridTemplateColumns: '1fr 1fr 1fr' }}>
            <Field label="Birth Month" required>                <select className="select" value={data.birthMonth} onChange={handleChange('birthMonth')} required>                  <option value="" disabled>Month</option>                  {months.map((m) => <option key={m} value={m}>{m}</option>)}                </select>              </Field>
            <Field label="Day" required><input className="input" type="number" min={1} max={31} value={data.birthDay} onChange={handleChange('birthDay')} required /></Field>
            <Field label="Year" required><input className="input" type="number" min={1900} max={2100} value={data.birthYear} onChange={handleChange('birthYear')} required /></Field>
          </div>
          <Field label="Country/Region" required><input className="input" value={data.country} onChange={handleChange('country')} required /></Field>
          <Field label="Address" required><input className="input" value={data.address} onChange={handleChange('address')} required /></Field>
          <Field label="City" required><input className="input" value={data.city} onChange={handleChange('city')} required /></Field>
          <Field label="Zip / Postal code" required><input className="input" value={data.zip} onChange={handleChange('zip')} required /></Field>
          <Field label="Type of service I am looking for" required><input className="input" value={data.serviceType} onChange={handleChange('serviceType')} required /></Field>
          <Field label="Insurance" required>              <select className="select" value={data.insurance} onChange={handleChange('insurance')} required>                <option value="" disabled>Select insurer</option>                {insurers.map((i)=> <option key={i} value={i}>{i}</option>)}              </select>            </Field>
          <Field label="How would you like to receive services?" required>              <select className="select" value={data.delivery} onChange={handleChange('delivery')} required>                <option value="" disabled>Choose</option>                {['Virtual','In Person','Hybrid'].map((m)=> <option key={m} value={m}>{m}</option>)}              </select>            </Field>
          <div style={{ gridColumn: '1 / -1' }}>
            <Field label="Notes (optional)"><textarea className="textarea" value={data.notes} onChange={handleChange('notes')} placeholder="Anything else we should know?" /></Field>
          </div>
          <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn primary">Submit Adult Form</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AdultForm

// Reusable Field component (kept in-file for simplicity)
const Field: React.FC<{ label: string; required?: boolean; children: React.ReactNode; }> = ({ label, required, children }) => (
  <div className="field">
    <label className="label">{label}{required ? <span className="req"> *</span> : null}</label>
    {children}
  </div>
)
