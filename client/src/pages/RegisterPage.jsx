import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { registerConsumer } from '../services/api';

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', phoneNumber: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => { document.title = 'Consumer Registration | RestoManage'; }, []);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Valid email is required';
    if (!/^\+?[0-9]{10,15}$/.test(form.phoneNumber)) e.phoneNumber = 'Valid phone is required';
    setErrors(e);
    return !Object.keys(e).length;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    try {
      await registerConsumer(form);
      toast.success('Registration successful!');
      setForm({ name: '', email: '', phoneNumber: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
  };

  return <main className="section"><h2>Consumer Registration</h2><form className="form" onSubmit={onSubmit}><input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />{errors.name && <small>{errors.name}</small>}<input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />{errors.email && <small>{errors.email}</small>}<input placeholder="Phone Number" value={form.phoneNumber} onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })} />{errors.phoneNumber && <small>{errors.phoneNumber}</small>}<button type="submit">Register</button></form></main>;
};

export default RegisterPage;
