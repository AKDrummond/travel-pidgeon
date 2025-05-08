import React, { useRef, useState, useEffect } from 'react';
import axios from 'axios';
import Header from './Header';
import Footer from './Footer';
import './CreateItinerary.css';

const CreateItinerary = () => {
  const [coverImage, setCoverImage] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [steps, setSteps] = useState([{ time: '', location: '', isCustom: false, description: '' }]);
  const [suggestions, setSuggestions] = useState([]);
  const fileInputRef = useRef();

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) setCoverImage(file);
  };

  const handleStepChange = (index, field, value) => {
    const updated = [...steps];
    updated[index][field] = value;
    setSteps(updated);

    if (field === 'location' && !updated[index].isCustom && value.length > 0) {
      axios.get(`/api/location/search?keyword=${value}`)
        .then(res => {
          updated[index].suggestions = res.data.retVal?.slice(0, 5) || [];
          setSteps([...updated]);
        });
    }
  };

  const addNewStep = () => {
    setSteps(prev => [...prev, { time: '', location: '', isCustom: false, description: '' }]);
  };

  const removeStep = (index) => {
    const updated = [...steps];
    updated.splice(index, 1);
    setSteps(updated);
  };

  const handleSuggestionClick = (index, name) => {
    const updated = [...steps];
    updated[index].location = name;
    updated[index].suggestions = [];
    setSteps(updated);
    addNewStep();
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    if (coverImage) formData.append('cover', coverImage);
    formData.append('steps', JSON.stringify(steps.filter(s => s.location || s.isCustom)));

    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/itinerary/create', formData, {
        headers: {
          Authorization: token,
          'Content-Type': 'multipart/form-data',
        },
      });
      alert('Itinerary created!');
    } catch (err) {
      console.error(err);
      alert('Failed to create itinerary.');
    }
  };

  useEffect(() => {
    const last = steps[steps.length - 1];
    if ((last.location || last.isCustom) && steps.length < 10) {
      addNewStep();
    }
  }, [steps]);

  return (
    <>
      <div className="create-container">
        <div className="upload-section">
          <div className="cover-placeholder" onClick={() => fileInputRef.current.click()}>
            {coverImage ? (
              <img src={URL.createObjectURL(coverImage)} alt="Cover" />
            ) : (
              'Upload a cover image'
            )}
          </div>
          <button onClick={() => fileInputRef.current.click()}>Upload</button>
          <input
            ref={fileInputRef}
            type="file"
            hidden
            accept="image/*"
            onChange={handleImageUpload}
          />
        </div>

        <div className="form-section">
          <label>Create Itinerary</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={255}
            placeholder="Description (0/255)"
          />

          <div className="location-list">
            <h4>Location List</h4>
            {steps.map((step, index) => (
              <div className="step-entry" key={index}>
                <input
                  placeholder="Time ex: 6:30"
                  value={step.time}
                  onChange={(e) => handleStepChange(index, 'time', e.target.value)}
                />
                <input
                  placeholder={step.isCustom ? 'Custom Name' : 'Location Name'}
                  value={step.location}
                  onChange={(e) => handleStepChange(index, 'location', e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !step.isCustom) handleSuggestionClick(index, step.location);
                  }}
                />
                <label>
                  <input
                    type="checkbox"
                    checked={step.isCustom}
                    onChange={(e) => handleStepChange(index, 'isCustom', e.target.checked)}
                  />
                  Custom
                </label>
                {step.isCustom && (
                  <textarea
                    placeholder="Description"
                    maxLength={255}
                    value={step.description}
                    onChange={(e) => handleStepChange(index, 'description', e.target.value)}
                  />
                )}
                {step.suggestions?.length > 0 && !step.isCustom && (
                  <ul className="suggestions">
                    {step.suggestions.map((s, i) => (
                      <li key={i} onClick={() => handleSuggestionClick(index, s.name)}>
                        {s.name}
                      </li>
                    ))}
                  </ul>
                )}
                {step.location && (
                  <button type="button" onClick={() => removeStep(index)}>✖</button>
                )}
              </div>
            ))}
          </div>

          <button className="post-btn" onClick={handleSubmit}>Post</button>
        </div>
      </div>
    </>
  );
};

export default CreateItinerary;
