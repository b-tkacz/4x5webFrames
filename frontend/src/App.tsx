
import { useState } from 'react'
import './App.css'
import ImageUploader from './components/ImageUploader'

function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleImageSelect = (file: File) => {
    const imageUrl = URL.createObjectURL(file);
    setSelectedImage(imageUrl);
  };

  return (
    <div className="app-container">
      <h1>4x5 Web Frames</h1>
      
      {!selectedImage ? (
        <div className="upload-section">
          <p>Select an image to get started</p>
          <ImageUploader onImageSelect={handleImageSelect} />
        </div>
      ) : (
        <div className="preview-section">
          <img src={selectedImage} alt="Selected" className="preview-image" />
          <button onClick={() => setSelectedImage(null)}>Choose Different Image</button>
        </div>
      )}
    </div>
  )
}

export default App
