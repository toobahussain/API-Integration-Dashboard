import useFetch from './hooks/useFetch';
import "./App.css";

function App() {
const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/users");
if (loading) {
  return <p className="loading">Loading...</p>;
}
if (error) {
  return <p className="error">Error: {error}</p>;
}

if (data.length === 0) {
  return <p className="empty">No users found.</p>;
}
return (
     <div className="app">
    <h1>Users Dashboard</h1>
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Username</th>
        <th>Email</th>
        <th>Phone</th>
      </tr>
    </thead>
    <tbody>
  {data.map((user) => (
    <tr key={user.id}>
      <td>{user.id}</td>
      <td>{user.username}</td>
      <td>{user.email}</td>
      <td>{user.phone}</td>
    </tr>
  ))}
</tbody>
  </table>
</div>
);
}
export default App;