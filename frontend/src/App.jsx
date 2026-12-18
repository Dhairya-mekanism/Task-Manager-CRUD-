import { useEffect, useState } from 'react';

const API = 'http://localhost:3000/users';

export default function App() {

  const [idCounter, setIdCounter] = useState(1);
  const [users,setUsers] = useState([]);
  const [name,setName] = useState('');
  const [number,setNumber] = useState('');
  const [email,setEmail] = useState('');
  const [editId,setEditId] = useState('');
  const [searchId,setSearchId] = useState('');
  const [error,setError] = useState('');

  async function loadusers(){
    const res = await fetch(API);
    const data = await res.json();
    setUsers(data);
    setError('');
     if (data.length > 0) {
    const maxId = Math.max(...data.map((u) => u.userId || 0));
    setIdCounter(maxId + 1);
    } 
    else {
      setIdCounter(1);
    }
  }

  useEffect(()=>{
    loadusers();
  },[]);

 
    
  async function handleSubmit(e){
    e.preventDefault();

    const userdata = {userId:idCounter,name,number,email};
    
    if(editId){
      const res = await fetch(`${API}/${editId}`,{
        method: 'PUT',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(userdata)
      })
      setEditId(null);
    }
    else{
      const res = await fetch(API,{
        method: 'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(userdata)
      })
    }
    
    setName('');
    setNumber('');
    setEmail('');
    loadusers();
  }

  async function handleDelete(id){
    const res = await fetch(`${API}/${id}`,{
      method:'DELETE'
    })
    loadusers();
  }

  async function handleEdit(user){
    setName(user.name);
    setNumber(user.number);
    setEmail(user.email);
    setEditId(user._id);
  }

  async function handleSearch(e) {
  e.preventDefault();

  if (!searchId.trim()) {
    loadusers();
    return;
  }

  const res = await fetch(`${API}/${searchId}`);
  const data = await res.json();
  if (!res.ok) {
    setUsers([]);
    setError(data.message)
    return;
  }

  setUsers([data]);
  setError('');
}
  return (
    <div>
      <h1>Users</h1>

      <form onSubmit={handleSubmit}>
        <input value={idCounter} readOnly />
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">{editId ? 'Update' : 'Add'}</button>
      </form>

      <form onSubmit={handleSearch}>
        <input placeholder="search by id" value={searchId} onChange={(e) => {setSearchId(e.target.value); if(e.target.value.trim()==''){loadusers();}}} />
        <button type="submit">Search</button>
        {error && <p style={{color:'red'}}>{error}</p>}
      </form>
      <ul>
        {users.map((user) => (
          <li key={user._id}>
            {user.userId} | {user.name} | {user.number} | {user.email}
            <button onClick={() => handleEdit(user)}>Edit</button>
            <button onClick={() => handleDelete(user._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}