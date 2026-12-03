import { useEffect, useState } from 'react';
import StudentForm from './StudentForm.jsx';
import StudentTable from './StudentTable.jsx';
import { getStudents, createStudent, updateStudent, deleteStudent } from './api.js';

export default function App() {
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [serverErrors, setServerErrors] = useState(null);

  const load = async () => {
    try {
      setStudents(await getStudents());
      setError('');
    } catch {
      setError('Cannot reach the server. Make sure Apache and MySQL are running in XAMPP.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const flash = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3000);
  };

  const handleSubmit = async (values) => {
    setSaving(true);
    setServerErrors(null);
    try {
      if (editing) {
        await updateStudent(editing.id, values);
        flash('Student updated successfully');
        setEditing(null);
      } else {
        await createStudent(values);
        flash('Student added successfully');
      }
      await load();
      return true;
    } catch (err) {
      if (err.fieldErrors) setServerErrors(err.fieldErrors);
      else setError(err.message);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (s) => {
    if (!window.confirm(`Delete ${s.full_name}?`)) return;
    try {
      await deleteStudent(s.id);
      if (editing?.id === s.id) setEditing(null);
      flash('Student deleted');
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (s) => {
    setEditing(s);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container">
      <header>
        <h1>Student Registration</h1>
        <p>Create, view, update and delete student records</p>
      </header>

      {notice && <div className="alert success">{notice}</div>}
      {error && <div className="alert error">{error}</div>}

      <StudentForm
        editing={editing}
        onSubmit={handleSubmit}
        onCancel={() => setEditing(null)}
        serverErrors={serverErrors}
        saving={saving}
      />

      <section className="card">
        <h2>Registered Students ({students.length})</h2>
        {loading ? <p className="empty">Loading...</p> : (
          <StudentTable students={students} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </section>
    </div>
  );
}
