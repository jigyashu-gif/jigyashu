import React, { useEffect, useState } from 'react';
import api from '../services/api';

const defaultField = {
  name: '',
  location: '',
  price: '',
  type: '',
  description: '',
  image: '',
  isAvailable: true
};

const AdminFields = () => {
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newField, setNewField] = useState({ ...defaultField });
  const [editFieldId, setEditFieldId] = useState(null);
  const [editField, setEditField] = useState({ ...defaultField });
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    fetchFields();
  }, []);

  const fetchFields = async () => {
    setLoading(true);
    try {
      const res = await api.get('/grounds/admin/grounds');
      setFields(res.data.data.grounds);
      setError(null);
    } catch (err) {
      setError('Failed to fetch fields');
    }
    setLoading(false);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/grounds/admin/grounds', newField);
      setFields([...fields, res.data.data.ground]);
      setNewField({ ...defaultField });
      setShowCreateModal(false);
    } catch (err) {
      alert('Failed to create field');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this field?')) return;
    try {
      await api.delete(`/grounds/admin/grounds/${id}`);
      setFields(fields.filter(f => f.id !== id));
    } catch (err) {
      alert('Failed to delete field');
    }
  };

  const handleEdit = (field) => {
    setEditFieldId(field.id);
    setEditField({ ...field });
    setShowEditModal(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put(`/grounds/admin/grounds/${editFieldId}`, editField);
      setFields(fields.map(f => f.id === editFieldId ? res.data.data.ground : f));
      setEditFieldId(null);
      setEditField({ ...defaultField });
      setShowEditModal(false);
    } catch (err) {
      alert('Failed to update field');
    }
  };

  const handleAvailability = async (id, isAvailable) => {
    try {
      await api.put(`/grounds/admin/grounds/${id}`, { isAvailable });
      setFields(fields.map(f => f.id === id ? { ...f, isAvailable } : f));
    } catch (err) {
      alert('Failed to update availability');
    }
  };

  return (
    <div className="container" style={{ padding: '3rem 0' }}>
      <h1>Manage Fields</h1>
      <button className="btn btn-primary mb-4" onClick={() => setShowCreateModal(true)}>
        + Add New Field
      </button>

      {/* Create Field Modal */}
      {showCreateModal && (
        <div className="modal show" style={{ display: 'block', background: 'rgba(0,0,0,0.3)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Create Field</h5>
                <button type="button" className="btn-close" onClick={() => setShowCreateModal(false)}></button>
              </div>
              <form onSubmit={handleCreate} className="modal-body">
                <input className="form-control mb-2" type="text" placeholder="Field Name" value={newField.name} onChange={e => setNewField({ ...newField, name: e.target.value })} required />
                <input className="form-control mb-2" type="text" placeholder="Location" value={newField.location} onChange={e => setNewField({ ...newField, location: e.target.value })} required />
                <input className="form-control mb-2" type="number" placeholder="Price" value={newField.price} onChange={e => setNewField({ ...newField, price: e.target.value })} required />
                <input className="form-control mb-2" type="text" placeholder="Type" value={newField.type} onChange={e => setNewField({ ...newField, type: e.target.value })} />
                <input className="form-control mb-2" type="text" placeholder="Description" value={newField.description} onChange={e => setNewField({ ...newField, description: e.target.value })} />
                <input className="form-control mb-2" type="text" placeholder="Image URL" value={newField.image} onChange={e => setNewField({ ...newField, image: e.target.value })} />
                <label className="form-check-label mb-2">
                  <input className="form-check-input" type="checkbox" checked={newField.isAvailable} onChange={e => setNewField({ ...newField, isAvailable: e.target.checked })} /> Available
                </label>
                <div className="modal-footer">
                  <button type="submit" className="btn btn-primary">Create</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowCreateModal(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Edit Field Modal */}
      {showEditModal && (
        <div className="modal show" style={{ display: 'block', background: 'rgba(0,0,0,0.3)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Field</h5>
                <button type="button" className="btn-close" onClick={() => setShowEditModal(false)}></button>
              </div>
              <form onSubmit={handleUpdate} className="modal-body">
                <input className="form-control mb-2" type="text" placeholder="Field Name" value={editField.name} onChange={e => setEditField({ ...editField, name: e.target.value })} required />
                <input className="form-control mb-2" type="text" placeholder="Location" value={editField.location} onChange={e => setEditField({ ...editField, location: e.target.value })} required />
                <input className="form-control mb-2" type="number" placeholder="Price" value={editField.price} onChange={e => setEditField({ ...editField, price: e.target.value })} required />
                <input className="form-control mb-2" type="text" placeholder="Type" value={editField.type} onChange={e => setEditField({ ...editField, type: e.target.value })} />
                <input className="form-control mb-2" type="text" placeholder="Description" value={editField.description} onChange={e => setEditField({ ...editField, description: e.target.value })} />
                <input className="form-control mb-2" type="text" placeholder="Image URL" value={editField.image} onChange={e => setEditField({ ...editField, image: e.target.value })} />
                <label className="form-check-label mb-2">
                  <input className="form-check-input" type="checkbox" checked={editField.isAvailable} onChange={e => setEditField({ ...editField, isAvailable: e.target.checked })} /> Available
                </label>
                <div className="modal-footer">
                  <button type="submit" className="btn btn-success">Save</button>
                  <button type="button" className="btn btn-secondary" onClick={() => setShowEditModal(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {loading ? <p>Loading...</p> : error ? <p style={{ color: 'red' }}>{error}</p> : (
        <div className="row">
          {fields.map(field => (
            <div className="col-md-4 mb-4" key={field.id}>
              <div className="card shadow-sm h-100">
                {field.image ? (
                  <img src={field.image} alt="Field" className="card-img-top" style={{ height: '180px', objectFit: 'cover' }} />
                ) : (
                  <div className="card-img-top bg-light d-flex align-items-center justify-content-center" style={{ height: '180px' }}>
                    <span className="text-muted">No Image</span>
                  </div>
                )}
                <div className="card-body">
                  <h5 className="card-title">{field.name}</h5>
                  <p className="card-text mb-1"><strong>Location:</strong> {field.location}</p>
                  <p className="card-text mb-1"><strong>Price:</strong> ${field.price}</p>
                  <p className="card-text mb-1"><strong>Type:</strong> {field.type}</p>
                  <p className="card-text mb-1"><strong>Description:</strong> {field.description}</p>
                  <div className="form-check form-switch mb-2">
                    <input className="form-check-input" type="checkbox" checked={field.isAvailable} onChange={e => handleAvailability(field.id, e.target.checked)} />
                    <label className="form-check-label">Available</label>
                  </div>
                  <button className="btn btn-info me-2" onClick={() => handleEdit(field)}>Edit</button>
                  <button className="btn btn-danger" onClick={() => handleDelete(field.id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminFields;
