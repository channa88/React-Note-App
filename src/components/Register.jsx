import React, { useState } from 'react'
import { saveData } from '../utils/storage'

const Register = ({ onRegister }) => {
const [form, setForm] = useState({ name: '', email: '', password: '' })

const handleSubmit = (e) => {
  e.preventDefault()
    if (!form.name || !form.email || !form.password) {
    alert('Please fill all fields')
    return
  }
  saveData('user', { ...form, id: Date.now() })
    onRegister()
}

return (
    <div className="card">
      <h2>Register (local)</h2>
      <form onSubmit={handleSubmit}>
        <div style={{marginBottom:8}}>
          <input className="input" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} />
        </div>
        <div style={{marginBottom:8}}>
          <input className="input" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} />
        </div>
        <div style={{marginBottom:8}}>
          <input className="input" type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password: e.target.value})} />
        </div>
        <div className="row">
          <button type="submit">Register</button>
        </div>
      </form>
    </div>
  )
}

export default Register