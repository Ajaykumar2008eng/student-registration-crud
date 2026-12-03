export default function StudentTable({ students, onEdit, onDelete }) {
  if (!students.length) return <p className="empty">No students registered yet.</p>;

  return (
    <div className="table-wrap">
      <table className="responsive">
        <thead>
          <tr>
            <th>#</th><th>Full Name</th><th>Email</th><th>Phone</th>
            <th>DOB</th><th>Gender</th><th>Course</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={s.id}>
              <td data-label="#">{i + 1}</td>
              <td data-label="Full Name">{s.full_name}</td>
              <td data-label="Email">{s.email}</td>
              <td data-label="Phone">{s.phone}</td>
              <td data-label="DOB">{s.dob}</td>
              <td data-label="Gender">{s.gender}</td>
              <td data-label="Course">{s.course}</td>
              <td data-label="Actions" className="row-actions">
                <button className="btn small" onClick={() => onEdit(s)}>Edit</button>
                <button className="btn small danger" onClick={() => onDelete(s)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
