import React, { useState } from 'react';
import '../components/Styles/Create.css';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { FaUpload } from "react-icons/fa";
import { categories } from '../constants.js';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [visibility, setVisibility] = useState('public');
  const [category, setCategory] = useState('');
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateInputs = () => {
    const newErrors = {};
    if (!title) newErrors.title = "Title is required.";
    if (!content) newErrors.content = "Content is required.";
    if (!category) newErrors.category = "Category is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5MB.");
      return;
    }
    setFile(selectedFile);
  };

  const handleSubmit = async () => {
    if (!validateInputs()) return;

    const formData = new FormData();
    formData.append('title', title);
    formData.append('content', content);
    formData.append('visibility', visibility);
    formData.append('category', category);
    if (file) formData.append('file', file);

    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/posts', {  // Adjust URL to match your backend route
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        alert("Post published successfully!");
        // Reset form or redirect
        setTitle('');
        setContent('');
        setVisibility('public');
        setCategory('');
        setFile(null);
      } else {
        alert("Failed to publish post!");
      }
    } catch (error) {
      console.error("Error submitting post:", error);
      alert("An error occurred while publishing the post.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="write">
      <div className="content">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isLoading}
        />
        {errors.title && <p className="error">{errors.title}</p>}
        <div className="editorBox">
          <ReactQuill
            className="editor"
            theme="snow"
            value={content}
            onChange={setContent}
          />
        </div>
        {errors.content && <p className="error">{errors.content}</p>}
      </div>
      <div className="writeMenu">
        <div className="item">
          <h2>Publish</h2>
          <input
            style={{ display: 'none' }}
            type="file"
            id="file"
            onChange={handleFileChange}
          />
          <label htmlFor="file" style={{ cursor: 'pointer' }}>
            Upload <FaUpload />
          </label>
          {file && (
            <div>
              <p>Selected File: {file.name}</p>
              {file.type.startsWith("image/") && (
                <img
                  src={URL.createObjectURL(file)}
                  alt="Preview"
                  style={{ maxWidth: "100%", maxHeight: "150px" }}
                />
              )}
            </div>
          )}
          <div className="show">
            <p><strong>Visibility:</strong></p>
            <input
              type="radio"
              name="show"
              id="public"
              value="public"
              checked={visibility === "public"}
              onChange={() => setVisibility("public")}
              disabled={isLoading}
            />
            <label htmlFor="public">Public</label>
            <input
              type="radio"
              name="show"
              id="private"
              value="private"
              checked={visibility === "private"}
              onChange={() => setVisibility("private")}
              disabled={isLoading}
            />
            <label htmlFor="private">Private</label>
          </div>
          <div className="buttons">
            <button onClick={handleSubmit} disabled={isLoading}>
              {isLoading ? "Publishing..." : "Publish"}
            </button>
          </div>
        </div>
        <div className="item">
          <h3>Category</h3>
          <div className="categories">
            {categories.map((cat) => (
              <div key={cat}>
                <input
                  type="radio"
                  name="cat"
                  id={cat}
                  value={cat}
                  checked={category === cat}
                  onChange={() => setCategory(cat)}
                  disabled={isLoading}
                />
                <label htmlFor={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</label>
              </div>
            ))}
          </div>
          {errors.category && <p className="error">{errors.category}</p>}
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
