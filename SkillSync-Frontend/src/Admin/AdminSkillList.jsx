import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function AdminSkillList() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingSkill, setEditingSkill] = useState(null); // For editing modal
  const [editForm, setEditForm] = useState({
    name: '',
    category: '',
    description: '',
    level: '',
    estimatedTime: ''
  });

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      setLoading(true);
      const response = await API.get('/skills');
      setSkills(response.data);
    } catch (err) {
      console.error('Failed to fetch skills:', err);
      setError('Unable to load skills.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this skill?')) return;
    try {
      await API.delete(`/skills/${id}`);
      setSkills((prev) => prev.filter((skill) => skill.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
      alert('Failed to delete skill.');
    }
  };

  const handleEditClick = (skill) => {
    setEditingSkill(skill);
    setEditForm({
      name: skill.name,
      category: skill.category || '',
      description: skill.description || '',
      level: skill.level || '',
      estimatedTime: skill.estimatedTime || ''
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/skills/${editingSkill.id}`, editForm);
      setEditingSkill(null);
      fetchSkills();
    } catch (err) {
      console.error('Update failed:', err);
      alert('Failed to update skill.');
    }
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">All Skills (Admin View)</h2>

      {loading ? (
        <div className="text-center text-muted">Loading...</div>
      ) : error ? (
        <div className="alert alert-danger text-center">{error}</div>
      ) : skills.length === 0 ? (
        <div className="alert alert-info text-center">No skills found.</div>
      ) : (
        <div className="d-flex flex-wrap justify-content-start">
          {skills.map((skill) => (
            <div key={skill.id} className="card p-3 m-2 shadow-sm" style={{ width: '300px' }}>
              <h5>{skill.name}</h5>
              <p><strong>ID:</strong> {skill.id}</p>
              <p><strong>Category:</strong> {skill.category || 'N/A'}</p>
              <p><strong>Description:</strong> {skill.description || 'N/A'}</p>
              <p><strong>Level:</strong> {skill.level}</p>
              <p><strong>Estimated Time:</strong> {skill.estimatedTime || 'N/A'}</p>
              <p><strong>Created By:</strong> {skill.creatorName || 'N/A'}</p>

              <div className="d-flex justify-content-between">
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => handleEditClick(skill)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(skill.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {editingSkill && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleEditSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">Edit Skill</h5>
                  <button type="button" className="btn-close" onClick={() => setEditingSkill(null)}></button>
                </div>
                <div className="modal-body">
                  <div className="mb-2">
                    <label>Name</label>
                    <input type="text" name="name" value={editForm.name} onChange={handleEditChange} className="form-control" />
                  </div>
                  <div className="mb-2">
                    <label>Category</label>
                    <input type="text" name="category" value={editForm.category} onChange={handleEditChange} className="form-control" />
                  </div>
                  <div className="mb-2">
                    <label>Description</label>
                    <textarea name="description" value={editForm.description} onChange={handleEditChange} className="form-control"></textarea>
                  </div>
                  <div className="mb-2">
                    <label>Level</label>
                    <input type="text" name="level" value={editForm.level} onChange={handleEditChange} className="form-control" />
                  </div>
                  <div className="mb-2">
                    <label>Estimated Time</label>
                    <input type="text" name="estimatedTime" value={editForm.estimatedTime} onChange={handleEditChange} className="form-control" />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setEditingSkill(null)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Save Changes</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
