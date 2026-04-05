import React, { ChangeEventHandler, useMemo, useState } from 'react'

interface ChildFormData {
  parentFirst: string
  parentLast: string
  email: string
  phone: string
  country: string
  address: string
  city: string
  zip: string
  childName: string
  age: string
  dob: string
  policyNumber: string
  insurance: string
  notes: string
}

const ChildForm: React.FC = () => {
  const [data, setData] = useState<ChildFormData>({
    parentFirst: '', parentLast: '', email: '', phone: '',
    country: 'United States', address: '', city: '', zip: '',
    childName: '', age: '', dob: '', policyNumber: '', insurance: '', notes: '',
  })

  const handleChange = <K extends keyof ChildFormData>(key: K): ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> =>
    (e) => setData((d) => ({ ...d, [key]: e.target.value as ChildFormData[K] }))

  const onSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault()
    alert("Children's form submitted. Replace with your submit handler.")
  }

  const insurers = useMemo(() => (
    ['Buckeye','CareSource','Molina','United Healthcare','Amerihealth','Aetna','Ohio Rise','Humana','Anthem Blue Cross Blue Shield','Medical Mutual','Tricare East','Other Medicaid']
  ), [])

  return (
    <div id="children" className="card border-sky form--child">
      <div className="form-title">Kampusland Children's Signup Form</div>
      <div className="card-body">
        <form onSubmit={onSubmit} className="formgrid formgrid-2">
          <Field label="Parent / Self First Name" required><input className="input" value={data.parentFirst} onChange={handleChange('parentFirst')} required /></Field>
          <Field label="Parent / Self Last Name" required><input className="input" value={data.parentLast} onChange={handleChange('parentLast')} required /></Field>
          <Field label="Email" required><input className="input" type="email" value={data.email} onChange={handleChange('email')} required /></Field>
          <Field label="Phone" required><input className="input" value={data.phone} onChange={handleChange('phone')} required /></Field>
          <Field label="Country/Region" required><input className="input" value={data.country} onChange={handleChange('country')} required /></Field>
          <Field label="Address" required><input className="input" value={data.address} onChange={handleChange('address')} required /></Field>
          <Field label="City" required><input className="input" value={data.city} onChange={handleChange('city')} required /></Field>
          <Field label="Zip / Postal code" required><input className="input" value={data.zip} onChange={handleChange('zip')} required /></Field>
          <Field label="Child's Name" required><input className="input" value={data.childName} onChange={handleChange('childName')} required /></Field>
          <Field label="Age" required><input className="input" type="number" min={0} value={data.age} onChange={handleChange('age')} required /></Field>
          <Field label="Date of Birth" required><input className="input" type="date" value={data.dob} onChange={handleChange('dob')} required /></Field>
          <Field label="Insurance Provider / Billing Number"><input className="input" value={data.policyNumber} onChange={handleChange('policyNumber')} /></Field>
          <Field label="Insurance" required>              <select className="select" value={data.insurance} onChange={handleChange('insurance')} required>                <option value="" disabled>Select insurer</option>                {insurers.map((i)=> <option key={i} value={i}>{i}</option>)}              </select>            </Field>
          <div style={{ gridColumn: '1 / -1' }}>
            <Field label="Notes (optional)"><textarea className="textarea" value={data.notes} onChange={handleChange('notes')} placeholder="Tell us about your child's needs" /></Field>
          </div>
          <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn" style={{ background: 'var(--sky)', color: '#fff', borderColor: 'var(--sky)' }}>Submit Children's Form</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ChildForm

const Field: React.FC<{ label: string; required?: boolean; children: React.ReactNode; }> = ({ label, required, children }) => (
  <div className="field">
    <label className="label">{label}{required ? <span className="req"> *</span> : null}</label>
    {children}
  </div>
)
