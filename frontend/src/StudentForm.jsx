import { useEffect, useState } from 'react';

export const COURSES = [
  'B.Tech Computer Science',
  'B.Tech Information Technology',
  'BCA',
  'MCA',
  'B.Sc Computer Science',
  'MBA',
];

const EMPTY = { full_name: '', email: '', phone: '', dob: '', gender: '', course: '' };

function validate(v) {
  const e = {};
  if (v.full_name.trim().length < 3) e.full_name = 'Full name must be at least 3 characters';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email';
  if (!/^[0-9]{10}$/.test(v.phone)) e.phone = 'Phone must be 10 digits';
  if (!v.dob) e.dob = 'Date of birth is required';
  if (!v.gender) e.gender = 'Select a gender';
  if (!v.course) e.course = 'Select a course';
  return e;
}

export default function StudentForm({ editing, onSubmit, onCancel, serverErrors, saving }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setValues(editing ? { ...EMPTY, ...editing } : EMPTY);
    setErrors({});
  }, [editing]);

  useEffect(() => {
    if (serverErrors) setErrors(serverErrors);
  }, [serverErrors]);

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const ok = await onSubmit(values);
    if (ok && !editing) setValues(EMPTY);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <form className="card form" onSubmit={submit} noValidate>
      <h2>{editing ? 'Edit Student' : 'Register Student'}</h2>

      <div className="grid">
        <label>
          Full Name
          <input name="full_name" value={values.full_name} onChange={change} placeholder="e.g. Arun Kumar" />
          {errors.full_name && <span className="err">{errors.full_name}</span>}
        </label>

        <label>
          Email
          <input type="email" name="email" value={values.email} onChange={change} placeholder="name@example.com" />
          {errors.email && <span className="err">{errors.email}</span>}
        </label>

        <label>
          Phone Number
          <input name="phone" value={values.phone} onChange={change} maxLength={10} inputMode="numeric" placeholder="10-digit number" />
          {errors.phone && <span className="err">{errors.phone}</span>}
        </label>

        <label>
          Date of Birth
          <input type="date" name="dob" max={today} value={values.dob} onChange={change} />
          {errors.dob && <span className="err">{errors.dob}</span>}
        </label>

        <div className="field">
          <span className="label-text">Gender</span>
          <div className="radios">
            {['Male', 'Female', 'Other'].map((g) => (
              <label key={g} className="radio">
                <input type="radio" name="gender" value={g} checked={values.gender === g} onChange={change} />
                {g}
              </label>
            ))}
          </div>
          {errors.gender && <span className="err">{errors.gender}</span>}
        </div>

        <label>
          Course
          <select name="course" value={values.course} onChange={change}>
            <option value="">-- Select course --</option>
            {COURSES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.course && <span className="err">{errors.course}</span>}
        </label>
      </div>

      <div className="actions">
        <button type="submit" className="btn primary" disabled={saving}>
          {saving ? 'Saving...' : editing ? 'Update Student' : 'Add Student'}
        </button>
        {editing && (
          <button type="button" className="btn" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
}
