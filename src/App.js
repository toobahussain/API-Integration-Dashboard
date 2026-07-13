import useFetch from './hooks/useFetch';
import "./App.css";

function App() {
const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/users");
const displayValue = (value) => value ?? "N/A";
if (loading) {
  if (loading) {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p className="loading-text">Loading users...</p>
    </div>
  );
}
}
if (error) {
  return <p className="error">Error: {error}</p>;
}

if (data.length === 0) {
  return <p className="empty">No users found.</p>;
}

return (
     <div className="app">
         <div className="dashboard">
    <h1>Users Dashboard</h1>
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Username</th>
        <th>Email</th>
        <th>Phone</th>
        <th>gender1</th>
      </tr>
    </thead>
    <tbody>
  {data.map((user) => (
    <tr key={displayValue(user.id)}>
      <td>{displayValue(user.id)}</td>
      <td>{displayValue(user.username)}</td>
      <td>{displayValue(user.email)}</td>
      <td>{displayValue(user.phone)}</td>
      <td>{displayValue(user.gender1)}</td>
    </tr>
  ))}
</tbody>
  </table>
  </div>
</div>
);
}
export default App;