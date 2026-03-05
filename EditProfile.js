import React, { useState } from 'react';
import '../styles/Profile.css';

function EditProfile({ profile, onSave, onCancel }) {
  const [formData, setFormData] = useState({ ...profile });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="profile-card">
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
        </label>
        <label>
          Bio:
          <textarea name="bio" value={formData.bio} onChange={handleChange}></textarea>
        </label>
        <label>
          Skills (comma separated):
          <input type="text" name="skills" value={formData.skills} onChange={handleChange} />
        </label>
        <label>
          GitHub:
          <input type="url" name="github" value={formData.github} onChange={handleChange} />
        </label>
        <label>
          LinkedIn:
          <input type="url" name="linkedin" value={formData.linkedin} onChange={handleChange} />
        </label>
        <label>
          Location:
          <input type="text" name="location" value={formData.location} onChange={handleChange} />
        </label>
        <label>
          Website:
          <input type="url" name="website" value={formData.website} onChange={handleChange} />
        </label>
        <button type="submit">Save</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </form>
    </div>
  );
}

export default EditProfile;