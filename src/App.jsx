import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PropertyForm from './components/PropertyForm';
import PreviewPanel from './components/PreviewPanel';
import FeatureStrip from './components/FeatureStrip';
import Footer from './components/Footer';
import Toast from './components/Toast';
import { BRAND_CONFIG, DEFAULT_PROPERTY_DATA, CREATIVE_TEMPLATES, PROPERTY_IMAGES } from './config/brand';
import { exportPostAsPng, copyDetailsToClipboard, sharePost } from './utils/exportPost';

export default function App() {
  const [formData, setFormData] = useState(DEFAULT_PROPERTY_DATA);
  const [errors, setErrors] = useState({});
  const [selectedTemplate, setSelectedTemplate] = useState(CREATIVE_TEMPLATES[0]);
  const [selectedImage, setSelectedImage] = useState(PROPERTY_IMAGES[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Validation function
  const validateForm = () => {
    const newErrors = {};
    if (!formData.propertyType?.trim()) {
      newErrors.propertyType = 'Property & Type is required';
    }
    if (!formData.location?.trim()) {
      newErrors.location = 'Location is required';
    }
    if (!formData.price?.trim()) {
      newErrors.price = 'Price is required';
    }
    if (!formData.highlights?.trim()) {
      newErrors.highlights = 'Highlights are required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Cycle image and style intelligently on each Generate
  const cyclePosterStyleAndImage = () => {
    // Pick next image from open-source gallery
    const currentImgIndex = PROPERTY_IMAGES.findIndex(img => img.id === selectedImage.id);
    const nextImg = PROPERTY_IMAGES[(currentImgIndex + 1) % PROPERTY_IMAGES.length];
    setSelectedImage(nextImg);

    // Pick next distinct layout/style template
    const currentTmplIndex = CREATIVE_TEMPLATES.findIndex(t => t.id === selectedTemplate.id);
    const nextTmpl = CREATIVE_TEMPLATES[(currentTmplIndex + 1) % CREATIVE_TEMPLATES.length];
    setSelectedTemplate(nextTmpl);
  };

  // Handle Generate Post button click
  const handleGenerate = () => {
    if (!validateForm()) {
      showToast('Please fill in all 4 property details', 'error');
      return;
    }

    setIsGenerating(true);
    // Automatically switch the poster style and property image on generation
    cyclePosterStyleAndImage();

    setTimeout(() => {
      setIsGenerating(false);
      showToast('New post style generated with high-res photo! ✨', 'success');
      const previewElem = document.getElementById('preview-section');
      if (previewElem && window.innerWidth < 1024) {
        previewElem.scrollIntoView({ behavior: 'smooth' });
      }
    }, 500);
  };

  // Randomize style and photo on demand
  const handleRandomize = () => {
    const randomImg = PROPERTY_IMAGES[Math.floor(Math.random() * PROPERTY_IMAGES.length)];
    const randomTmpl = CREATIVE_TEMPLATES[Math.floor(Math.random() * CREATIVE_TEMPLATES.length)];
    setSelectedImage(randomImg);
    setSelectedTemplate(randomTmpl);
    showToast(`Switched to "${randomTmpl.name}" style`, 'info');
  };

  // Handle Reset button click
  const handleReset = () => {
    setFormData({
      propertyType: '',
      location: '',
      price: '',
      highlights: '',
    });
    setErrors({});
    showToast('Form reset. Enter new property details.', 'info');
  };

  // Handle Download Post PNG
  const handleDownload = async () => {
    if (!formData.propertyType?.trim()) {
      showToast('Please enter property details before downloading', 'error');
      return;
    }

    try {
      setIsDownloading(true);
      const safeFileName = `${(formData.propertyType || 'Property').replace(/[^a-zA-Z0-9]/g, '_')}_Post.png`;
      await exportPostAsPng('property-creative-card', safeFileName);
      showToast('Post downloaded successfully! 📸', 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to export post. Please try again.', 'error');
    } finally {
      setIsDownloading(false);
    }
  };

  // Handle Copy Details
  const handleCopy = async () => {
    try {
      await copyDetailsToClipboard(formData, BRAND_CONFIG);
      setCopiedText(true);
      showToast('Property details copied to clipboard! 📋', 'success');
      setTimeout(() => setCopiedText(false), 2500);
    } catch {
      showToast('Failed to copy details to clipboard', 'error');
    }
  };

  // Handle Share
  const handleShare = async () => {
    try {
      const res = await sharePost(formData, BRAND_CONFIG);
      if (res.method === 'native') {
        showToast('Shared successfully!', 'success');
      } else {
        showToast('Details copied to clipboard for sharing! 🔗', 'success');
      }
    } catch {
      // Cancelled
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      {/* 1. Header */}
      <Header />

      {/* 2. Hero Section */}
      <Hero />

      {/* 3. Main Workspace (Desktop 2-col, Mobile vertical stack) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Input Panel (Span 6 on desktop) */}
          <div className="lg:col-span-6 w-full">
            <PropertyForm
              formData={formData}
              errors={errors}
              onChange={setFormData}
              onGenerate={handleGenerate}
              onReset={handleReset}
              isGenerating={isGenerating}
            />
          </div>

          {/* RIGHT: Preview Panel (Span 6 on desktop) */}
          <div id="preview-section" className="lg:col-span-6 w-full">
            <PreviewPanel
              propertyData={formData}
              selectedTemplate={selectedTemplate}
              onSelectTemplate={setSelectedTemplate}
              selectedImage={selectedImage}
              onSelectImage={setSelectedImage}
              onRandomize={handleRandomize}
              onDownload={handleDownload}
              onCopy={handleCopy}
              onShare={handleShare}
              isDownloading={isDownloading}
              copiedText={copiedText}
            />
          </div>

        </div>
      </main>

      {/* 4. Lower Feature Strip */}
      <FeatureStrip />

      {/* 5. Footer */}
      <Footer />

      {/* Toast notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
