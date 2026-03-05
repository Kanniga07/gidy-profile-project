import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Profile from './components/Profile';
import EditProfile from './components/EditProfile';
import './styles/App.css';

function App() {
  const [profile, setProfile] = useState({});
  const [editing, setEditing] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get('http://localhost:5000/profile');
      setProfile(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const updateProfile = async (updatedProfile) => {
    try {
      await axios.put('http://localhost:5000/profile', updatedProfile);
      setProfile(updatedProfile);
      setEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark-mode');
  };

  return (
    <div className="App">
      <header>
        <h1>The Profile Project</h1>
        <button onClick={toggleDarkMode}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </header>
      {editing ? (
        <EditProfile profile={profile} onSave={updateProfile} onCancel={() => setEditing(false)} />
      ) : (
        <Profile profile={profile} onEdit={() => setEditing(true)} />
      )}
    </div>
  );
}

export default App;