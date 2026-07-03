import React, { useState, useRef, useEffect } from 'react';
import { 
  Cloud, 
  Upload, 
  Sparkles, 
  Image as ImageIcon, 
  Sliders, 
  Copy, 
  Check, 
  Trash2, 
  FileText, 
  Layers, 
  Zap, 
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  Search,
  Plus,
  Database,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  getCloudinaryUrl, 
  uploadToCloudinary, 
  CLOUDINARY_CONFIG, 
  CloudinaryTransformations 
} from '../utils/cloudinary';

// Expanded default food products that the user can play with instantly
const PRESET_SHOWCASE_IMAGES = [
  {
    id: 'bananas',
    name: 'Fresh Organic Bananas',
    publicId: 'cld-sample-4', // Cloudinary demo public ID
    url: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80',
    isUploaded: false,
    size: '124 KB',
    category: 'Fruits'
  },
  {
    id: 'strawberries',
    name: 'Organic Strawberry Tart',
    publicId: 'sample', // Cloudinary demo public ID
    url: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80',
    isUploaded: false,
    size: '412 KB',
    category: 'Snacks'
  },
  {
    id: 'spinach',
    name: 'Fresh Farm Spinach',
    publicId: 'cld-sample-2', // Cloudinary demo public ID
    url: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=600&q=80',
    isUploaded: false,
    size: '180 KB',
    category: 'Vegetables'
  },
  {
    id: 'bread',
    name: 'Artisanal Sourdough Bread',
    publicId: 'cld-sample-3', // Cloudinary demo public ID
    url: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=600&q=80',
    isUploaded: false,
    size: '320 KB',
    category: 'Bakery'
  },
  {
    id: 'milk',
    name: 'Premium Grass-Fed Whole Milk',
    publicId: 'sample', // Cloudinary demo public ID
    url: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80',
    isUploaded: false,
    size: '245 KB',
    category: 'Dairy'
  },
  {
    id: 'avocados',
    name: 'Organic California Avocados',
    publicId: 'cld-sample', // Cloudinary demo public ID
    url: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80',
    isUploaded: false,
    size: '380 KB',
    category: 'Fruits'
  },
  {
    id: 'tomatoes',
    name: 'Vine-Ripened Cherry Tomatoes',
    publicId: 'cld-sample-4', // Cloudinary demo public ID
    url: 'https://images.unsplash.com/photo-1546470427-0d4db154ceb7?auto=format&fit=crop&w=600&q=80',
    isUploaded: false,
    size: '150 KB',
    category: 'Vegetables'
  },
  {
    id: 'kale',
    name: 'Nutritious Curly Kale Leaves',
    publicId: 'cld-sample-2', // Cloudinary demo public ID
    url: 'https://images.unsplash.com/photo-1628773822503-930a84094cfd?auto=format&fit=crop&w=600&q=80',
    isUploaded: false,
    size: '210 KB',
    category: 'Vegetables'
  },
  {
    id: 'apples',
    name: 'Red Crispy Honeycrisp Apples',
    publicId: 'cld-sample-5', // Cloudinary demo public ID
    url: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80',
    isUploaded: false,
    size: '290 KB',
    category: 'Fruits'
  }
];

export default function AdminCloudinary() {
  // Gallery list state (starts with presets + persisted localStorage items)
  const [galleryImages, setGalleryImages] = useState<any[]>(() => {
    const saved = localStorage.getItem('organic_market_cloud_images');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        console.error('Failed to parse saved images', e);
      }
    }
    return PRESET_SHOWCASE_IMAGES;
  });

  const [activeImage, setActiveImage] = useState<any>(() => {
    const saved = localStorage.getItem('organic_market_cloud_images');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed[0];
        }
      } catch (e) {}
    }
    return PRESET_SHOWCASE_IMAGES[0];
  });

  // UI States
  const [gallerySearch, setGallerySearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isAddingImage, setIsAddingImage] = useState(false);
  const [newImageName, setNewImageName] = useState('');
  const [newImageSource, setNewImageSource] = useState('');
  const [newImageCategory, setNewImageCategory] = useState('Fruits');

  // Upload States
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Copy URL States
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  // Transformations State
  const [transforms, setTransforms] = useState<CloudinaryTransformations>({
    width: 600,
    height: 600,
    crop: 'fill',
    gravity: 'auto',
    quality: 'auto',
    format: 'auto',
    effect: undefined,
    radius: undefined,
  });

  const isDemoMode = CLOUDINARY_CONFIG.cloudName === 'demo';

  // Persist gallery images list to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('organic_market_cloud_images', JSON.stringify(galleryImages));
  }, [galleryImages]);

  // Build the live transformed URL
  const transformedUrl = activeImage.isUploaded 
    ? getCloudinaryUrl(activeImage.publicId, transforms)
    : `https://res.cloudinary.com/${CLOUDINARY_CONFIG.cloudName}/image/upload/${
        buildTransformString(transforms)
      }/${activeImage.publicId}`;

  function buildTransformString(t: CloudinaryTransformations): string {
    const segments: string[] = [];
    if (t.width) segments.push(`w_${t.width}`);
    if (t.height) segments.push(`h_${t.height}`);
    if (t.crop) segments.push(`c_${t.crop}`);
    if (t.gravity) segments.push(`g_${t.gravity}`);
    if (t.quality) segments.push(`q_${t.quality}`);
    if (t.format) segments.push(`f_${t.format}`);
    if (t.effect) segments.push(`e_${t.effect}`);
    if (t.radius) segments.push(`r_${t.radius}`);
    
    // Auto additions
    if (!t.quality) segments.push('q_auto');
    if (!t.format) segments.push('f_auto');

    return segments.join(',');
  }

  // Handle direct file uploads to cloud
  const handleFileUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (PNG, JPG, WEBP, SVG).');
      return;
    }

    setUploadError(null);
    setUploadProgress(0);

    try {
      const response = await uploadToCloudinary(file, (percent) => {
        setUploadProgress(percent);
      });

      const readableSize = (file.size / (1024 * 1024)).toFixed(2) + ' MB';

      const newImg = {
        id: `uploaded_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`,
        name: file.name.split('.')[0].replace(/[-_]/g, ' '),
        publicId: response.public_id,
        url: response.secure_url,
        isUploaded: true,
        size: readableSize,
        category: 'Fruits'
      };

      setGalleryImages((prev) => [newImg, ...prev]);
      setActiveImage(newImg);
      setUploadProgress(null);
    } catch (err: any) {
      setUploadError(err.message || 'Failed to upload image. Please try again.');
      setUploadProgress(null);
    }
  };

  // Add custom URL / public ID manually
  const handleAddCustomImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageName.trim() || !newImageSource.trim()) return;

    let publicId = newImageSource.trim();
    let finalUrl = newImageSource.trim();

    // Parse Cloudinary URL if pasted
    const cldUrlPattern = /res\.cloudinary\.com\/([^/]+)\/image\/upload\/(?:v\d+\/)?(?:[^/]+\/)*(.*)$/;
    const match = finalUrl.match(cldUrlPattern);
    
    if (match) {
      publicId = match[2].replace(/\.[^/.]+$/, ''); // Strip extension
    } else if (finalUrl.startsWith('http')) {
      // General URL fallback
      publicId = `custom_${Math.random().toString(36).substring(2, 7)}`;
    }

    const newImg = {
      id: `custom_added_${Date.now()}`,
      name: newImageName.trim(),
      publicId: publicId,
      url: finalUrl.startsWith('http') ? finalUrl : `https://res.cloudinary.com/${CLOUDINARY_CONFIG.cloudName}/image/upload/${publicId}`,
      isUploaded: finalUrl.startsWith('http') ? true : false,
      size: 'Cloud Sourced',
      category: newImageCategory
    };

    setGalleryImages((prev) => [newImg, ...prev]);
    setActiveImage(newImg);
    setNewImageName('');
    setNewImageSource('');
    setIsAddingImage(false);
  };

  // Delete uploaded / custom image from gallery
  const handleDeleteImage = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    setGalleryImages((prev) => {
      const filtered = prev.filter((img) => img.id !== id);
      // If we deleted the active image, select the next available one
      if (activeImage.id === id) {
        if (filtered.length > 0) {
          setActiveImage(filtered[0]);
        } else {
          setActiveImage(PRESET_SHOWCASE_IMAGES[0]);
        }
      }
      return filtered.length > 0 ? filtered : PRESET_SHOWCASE_IMAGES;
    });
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileUpload(e.target.files[0]);
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(transformedUrl);
      setCopiedUrl(transformedUrl);
      setTimeout(() => setCopiedUrl(null), 2000);
    } catch (err) {}
  };

  const resetTransformations = () => {
    setTransforms({
      width: 600,
      height: 600,
      crop: 'fill',
      gravity: 'auto',
      quality: 'auto',
      format: 'auto',
      effect: undefined,
      radius: undefined,
    });
  };

  // Filter gallery items
  const filteredGallery = galleryImages.filter((img) => {
    const matchesSearch = img.name.toLowerCase().includes(gallerySearch.toLowerCase()) || 
                          img.publicId.toLowerCase().includes(gallerySearch.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || img.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const uniqueCategories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'Bakery', 'Snacks'];

  return (
    <div className="space-y-8 animate-fade-in" id="cloudinary-dashboard-view">
      
      {/* 1. GREETING / HERO HEADER */}
      <div className="p-8 bg-gradient-to-tr from-indigo-950 via-slate-900 to-indigo-900 rounded-3xl text-white relative overflow-hidden border border-indigo-500/10 shadow-xl">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="relative z-10 space-y-3.5 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/20 border border-indigo-500/30 rounded-full text-xs font-semibold text-indigo-300 uppercase tracking-wide">
            <Cloud className="w-3.5 h-3.5 animate-pulse" />
            <span>Digital Asset Sourcing</span>
          </span>
          <h2 className="text-3xl font-serif font-black leading-tight">Cloud Media Workstation</h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Upload, browse, store, and optimize high-resolution digital media assets. Customize, format, crop, and apply real-time transforms, then copy direct production-ready links to store inside your catalog!
          </p>
        </div>

        <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-indigo-500/10 blur-2xl pointer-events-none" />
      </div>

      {/* 2. LIVE STATISTICS & CONNECTIVITY */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 shrink-0">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Vault Capacity</span>
            <span className="text-lg font-bold text-slate-800">{galleryImages.length} Assets</span>
          </div>
        </div>

        <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600 shrink-0">
            <Cloud className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Custom Uploads</span>
            <span className="text-lg font-bold text-slate-800">
              {galleryImages.filter(img => img.id.startsWith('uploaded_') || img.id.startsWith('custom_added_')).length} Stored
            </span>
          </div>
        </div>

        <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-sky-50 rounded-xl text-sky-600 shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Sourcing Node</span>
            <span className="text-xs font-bold text-sky-800 bg-sky-50 px-2 py-0.5 rounded-md border border-sky-100 truncate max-w-[130px] inline-block mt-0.5">
              {isDemoMode ? 'cloudinary://demo' : `cld://${CLOUDINARY_CONFIG.cloudName}`}
            </span>
          </div>
        </div>

        <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 rounded-xl text-amber-600 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Security Protocol</span>
            <span className="text-lg font-bold text-slate-800">Unsigned SSL</span>
          </div>
        </div>

      </div>

      {/* CREDENTIALS DETAILED CAPTION */}
      <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col md:flex-row gap-4 items-start md:items-center justify-between text-xs">
        <div className="flex gap-2.5 items-start">
          <AlertCircle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
          <p className="text-slate-500 leading-normal">
            Currently working in the persistent client-side cloud workspace. All assets you upload, drop, or manually save will be kept visible in this gallery and preserved via database state.
          </p>
        </div>
        {!isDemoMode && (
          <span className="font-bold text-emerald-600 flex items-center gap-1.5 shrink-0 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
            Live Cloud API Sync Active
          </span>
        )}
      </div>

      {/* 3. CORE MEDIA VAULT GALLERY SECTION (FULL WIDTH) */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-6">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-50">
          <div className="space-y-1">
            <h3 className="font-serif font-black text-slate-800 text-lg flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-indigo-600" />
              <span>Cloud Media Vault & Gallery</span>
            </h3>
            <p className="text-xs text-slate-400">All stored digital media assets, fully visible and interactive. Click any image to load it in the Workspace.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* ADD CUSTOM IMAGE BUTTON */}
            <button
              onClick={() => setIsAddingImage(!isAddingImage)}
              className="px-4 py-2 bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer border border-indigo-100"
            >
              <Plus className="w-4 h-4" />
              <span>Add External Cloud Image</span>
            </button>
            
            {/* MANUAL SELECT TRIGGER */}
            <button
              onClick={triggerFileSelect}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>Upload New Asset</span>
            </button>
          </div>
        </div>

        {/* ADD MANUALLY SECTION EXPANDABLE FORM */}
        <AnimatePresence>
          {isAddingImage && (
            <motion.form
              onSubmit={handleAddCustomImage}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="p-5 bg-indigo-50/40 rounded-2xl border border-indigo-100/50 space-y-4 overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-800 block">Add New Asset to Stored Gallery</span>
                <button 
                  type="button" 
                  onClick={() => setIsAddingImage(false)}
                  className="text-[10px] text-slate-400 hover:text-indigo-600 font-bold cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Image Display Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Organic Honey Jar"
                    value={newImageName}
                    onChange={(e) => setNewImageName(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-indigo-500 font-semibold text-slate-700"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Category Tag</label>
                  <select
                    value={newImageCategory}
                    onChange={(e) => setNewImageCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-indigo-500 font-semibold text-slate-700"
                  >
                    <option value="Fruits">Fruits</option>
                    <option value="Vegetables">Vegetables</option>
                    <option value="Dairy">Dairy</option>
                    <option value="Bakery">Bakery</option>
                    <option value="Snacks">Snacks</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Cloudinary Public ID / Direct URL</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. sample or https://images.unsplash.com/..."
                    value={newImageSource}
                    onChange={(e) => setNewImageSource(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-indigo-500 font-semibold text-slate-700 font-mono"
                  />
                </div>

              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Save to Cloud Stored Gallery</span>
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* SEARCH AND CATEGORY FILTER TABS */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between pt-1">
          
          <div className="relative w-full md:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search images by name or public ID..."
              value={gallerySearch}
              onChange={(e) => setGallerySearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-indigo-500 font-semibold text-slate-700 transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {uniqueCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold tracking-wide uppercase transition-all cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* IMAGE GALLERY DISPLAY GRID (SCROLLABLE OR COLLAPSIBLE) */}
        {filteredGallery.length === 0 ? (
          <div className="p-12 text-center border border-dashed border-slate-200 rounded-2xl space-y-3">
            <div className="p-3 bg-slate-50 rounded-full inline-block text-slate-400">
              <Search className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-700">No matching cloud images found</p>
              <p className="text-[10px] text-slate-400">Try adjusting your filters or search keywords, or add a new custom image!</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-4">
            {filteredGallery.map((img) => {
              const isSelected = activeImage.id === img.id;
              const isDefaultPreset = PRESET_SHOWCASE_IMAGES.some(p => p.id === img.id && !img.id.startsWith('uploaded_'));
              
              return (
                <button
                  key={img.id}
                  onClick={() => {
                    setActiveImage(img);
                    setUploadError(null);
                  }}
                  className={`p-2 rounded-2xl border text-left flex flex-col gap-2 transition-all cursor-pointer relative group overflow-hidden ${
                    isSelected 
                      ? 'border-indigo-600 bg-indigo-50/20 shadow-md ring-2 ring-indigo-500/10' 
                      : 'border-slate-100 hover:border-slate-300 bg-white hover:shadow-sm'
                  }`}
                  title={`${img.name} (${img.publicId})`}
                >
                  <div className="aspect-square w-full rounded-xl overflow-hidden bg-slate-100 relative border border-slate-100">
                    <img 
                      src={img.url} 
                      alt={img.name} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Badge */}
                    <span className="absolute top-1 left-1 px-1.5 py-0.5 bg-slate-900/70 backdrop-blur-sm text-[8px] font-bold text-white rounded">
                      {img.category}
                    </span>

                    {/* Delete trigger for uploaded / custom items */}
                    {!isDefaultPreset && (
                      <button
                        onClick={(e) => handleDeleteImage(img.id, e)}
                        className="absolute top-1 right-1 p-1 bg-red-600/95 hover:bg-red-700 text-white rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Delete Stored Image"
                      >
                        <Trash2 className="w-2.5 h-2.5" />
                      </button>
                    )}
                  </div>
                  
                  <div className="px-0.5 space-y-0.5">
                    <span className="text-[10px] font-bold text-slate-700 line-clamp-1 block leading-tight">
                      {img.name}
                    </span>
                    <span className="text-[8px] text-slate-400 font-mono block truncate">
                      {img.publicId}
                    </span>
                  </div>

                  {/* Selected Indicator Check Dot */}
                  {isSelected && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-indigo-600 rounded-full border border-white flex items-center justify-center text-white">
                      <div className="w-1 h-1 bg-white rounded-full" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}

      </div>

      {/* 4. DRAG AND DROP FILE UPLOAD AREA (INTEGRATED) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COMPONENT: FILE SOURCING PANEL & REAL-TIME TRANSFORM CONTROLS (LG: COL-SPAN-5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* DRAG DROP BLOCK */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4">
            <h4 className="font-serif font-black text-slate-800 text-base">Direct Media Upload Hub</h4>
            
            <div
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              onClick={triggerFileSelect}
              className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-3 select-none relative overflow-hidden ${
                isDragging 
                  ? 'border-indigo-600 bg-indigo-50/20' 
                  : 'border-slate-200 hover:border-slate-300 bg-slate-50/30 hover:bg-slate-50/80'
              }`}
            >
              <input 
                type="file"
                ref={fileInputRef}
                onChange={onFileChange}
                accept="image/*"
                className="hidden"
              />

              {uploadProgress !== null ? (
                <div className="w-full py-4 space-y-3 flex flex-col items-center">
                  <div className="p-3 bg-indigo-50 rounded-full text-indigo-600 animate-bounce">
                    <Cloud className="w-6 h-6" />
                  </div>
                  <div className="w-full max-w-xs space-y-1">
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600"
                        initial={{ width: '0%' }}
                        animate={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-bold font-mono text-indigo-600 block text-center">
                      Uploading {uploadProgress}%
                    </span>
                  </div>
                </div>
              ) : (
                <>
                  <div className="p-3 bg-white rounded-full shadow-sm text-indigo-600 border border-slate-100">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-xs font-bold text-slate-800">Drag and drop file here</span>
                    <span className="block text-[10px] text-slate-400 font-medium">PNG, JPG, WEBP, SVG (Max 5MB)</span>
                  </div>
                  <button className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-600 text-indigo-700 hover:text-white rounded-xl text-[10px] font-bold transition-all cursor-pointer">
                    Browse Local File
                  </button>
                </>
              )}
            </div>

            {uploadError && (
              <div className="p-3 bg-red-50 text-red-800 border border-red-100 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span className="font-semibold">{uploadError}</span>
              </div>
            )}
          </div>

          {/* PLAYGROUND REAL-TIME TRANSFORM CONTROLS */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-6">
            <div className="flex justify-between items-center pb-2 border-b border-slate-50">
              <div className="flex items-center gap-1.5 text-slate-800 font-serif font-black text-base">
                <Sliders className="w-4 h-4 text-indigo-600" />
                <h4>Transformation Config</h4>
              </div>
              <button 
                type="button"
                onClick={resetTransformations}
                className="text-[10px] text-indigo-600 font-bold hover:underline cursor-pointer"
              >
                Reset Default
              </button>
            </div>

            <div className="space-y-4 font-sans text-xs">
              
              {/* SIZE CONTROLS */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Width (Pixels)</label>
                  <input 
                    type="number" 
                    min={50} 
                    max={2000}
                    value={transforms.width || ''}
                    onChange={(e) => setTransforms(prev => ({ ...prev, width: Number(e.target.value) || undefined }))}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-700 font-mono"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Height (Pixels)</label>
                  <input 
                    type="number" 
                    min={50} 
                    max={2000}
                    value={transforms.height || ''}
                    onChange={(e) => setTransforms(prev => ({ ...prev, height: Number(e.target.value) || undefined }))}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-700 font-mono"
                  />
                </div>
              </div>

              {/* CROP MODE */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Crop Delivery Mode</label>
                <select
                  value={transforms.crop || ''}
                  onChange={(e) => setTransforms(prev => ({ ...prev, crop: (e.target.value || undefined) as any }))}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-700"
                >
                  <option value="fill">Fill (Resize and crop to aspect ratio)</option>
                  <option value="fit">Fit (Fit completely inside bounding box)</option>
                  <option value="limit">Limit (Fit inside, but do not upscale)</option>
                  <option value="scale">Scale (Stretch to exact dimensions)</option>
                  <option value="thumb">Thumb (Generate a smart square thumbnail)</option>
                </select>
              </div>

              {/* CORNER RADIUS */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Corner Rounding</label>
                <select
                  value={transforms.radius || ''}
                  onChange={(e) => setTransforms(prev => ({ ...prev, radius: (e.target.value || undefined) as any }))}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-700"
                >
                  <option value="">Square (0px)</option>
                  <option value="16">Rounded Large (16px)</option>
                  <option value="40">Rounded XL (40px)</option>
                  <option value="max">Circular / Pill (max)</option>
                </select>
              </div>

              {/* ARTISTIC FILTERS */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Cloudinary Artistic Filters</label>
                <select
                  value={transforms.effect || ''}
                  onChange={(e) => setTransforms(prev => ({ ...prev, effect: (e.target.value || undefined) as any }))}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-700"
                >
                  <option value="">Standard (No artistic filters)</option>
                  <option value="grayscale">Grayscale</option>
                  <option value="sepia">Sepia (Warm classic)</option>
                  <option value="blur:200">Blur: Soft (200)</option>
                  <option value="blur:500">Blur: Heavy (500)</option>
                  <option value="vignette">Vignette shadow framing</option>
                  <option value="blackwhite">High Contrast Black & White</option>
                </select>
              </div>

              {/* FILE FORMAT */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">File Output Format</label>
                  <select
                    value={transforms.format || ''}
                    onChange={(e) => setTransforms(prev => ({ ...prev, format: (e.target.value || undefined) as any }))}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-700"
                  >
                    <option value="auto">⚡ Auto (Best browser fit)</option>
                    <option value="webp">WebP (Compressed modern)</option>
                    <option value="png">PNG (Lossless alpha)</option>
                    <option value="jpg">JPEG (Standard compression)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Image Sizing Quality</label>
                  <select
                    value={transforms.quality || ''}
                    onChange={(e) => setTransforms(prev => ({ ...prev, quality: (e.target.value || undefined) as any }))}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-700"
                  >
                    <option value="auto">⚡ Auto (Auto optimize bytes)</option>
                    <option value="auto:best">Best Sizing (Lossless look)</option>
                    <option value="auto:good">Balanced Good Sizing</option>
                    <option value="auto:eco">Eco Compression (Super fast)</option>
                  </select>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: PREVIEW & EXPORT (LG: COL-SPAN-7) */}
        <div className="lg:col-span-7 space-y-6 flex flex-col h-full">
          
          {/* COMPARATIVE PREVIEWS PANEL */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-6 flex-grow flex flex-col justify-between">
            <div className="pb-3 border-b border-slate-50 flex items-center justify-between">
              <h4 className="font-serif font-black text-slate-800 text-base">Asset Optimization Compare</h4>
              <div className="flex items-center gap-1.5 bg-indigo-50 text-indigo-700 text-[10px] font-extrabold px-3 py-1 rounded-full border border-indigo-100/40">
                <Zap className="w-3.5 h-3.5 animate-pulse" />
                <span>Real-Time Processing</span>
              </div>
            </div>

            {/* DUAL DISPLAY BLOCKS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center justify-center my-auto py-4">
              
              {/* ORIGINAL */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Original Source</span>
                  <span className="text-[10px] font-bold text-slate-400 font-mono">
                    {activeImage.size || '340 KB'}
                  </span>
                </div>
                <div className="aspect-square w-full rounded-2xl overflow-hidden bg-slate-50 border border-slate-100/80 relative group">
                  <img 
                    src={activeImage.url} 
                    alt="Original" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <div className="text-white text-[10px] font-sans">
                      <span className="block font-bold">Uncompressed Asset Link</span>
                      <span className="font-mono text-slate-300 opacity-90 truncate block max-w-[200px]">
                        {activeImage.url}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* OPTIMIZED */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Cloudinary Delivery</span>
                  </span>
                  <span className="text-[10px] font-extrabold text-indigo-600 font-mono bg-indigo-50/50 px-2 py-0.5 rounded-full border border-indigo-100/30">
                    ~ {transforms.effect ? 'Tuned Style' : 'Optimized -70%'}
                  </span>
                </div>
                <div className="aspect-square w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/50 flex items-center justify-center relative">
                  <img 
                    src={transformedUrl} 
                    alt="Transformed Cloudinary asset" 
                    className="w-full h-full object-cover transition-all duration-300"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Watermark badge of currently applied features */}
                  <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-800 text-[9px] font-mono font-bold text-slate-200 flex items-center gap-1">
                    <Layers className="w-3 h-3 text-indigo-400" />
                    <span>{transforms.format === 'auto' ? 'f_auto' : transforms.format},{transforms.quality === 'auto' ? 'q_auto' : 'q_80'}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* DESCRIPTION OF PERFORMANCE SAVINGS */}
            <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-start gap-3 text-xs leading-relaxed text-slate-500">
              <FileText className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <strong>How does this save bandwidth?</strong> Cloudinary delivers this product image via high-efficiency formats (like <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded font-mono text-[10px]">AVIF</code> or <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded font-mono text-[10px]">WebP</code>) depending on the shopper's browser, compressing file sizes heavily while maintaining rich crystal-clear visual quality.
              </div>
            </div>

          </div>

          {/* GENERATED URL CODE BLOCK */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-4">
            <h4 className="font-serif font-black text-slate-800 text-base">Generated Delivery Link</h4>
            
            <div className="space-y-3">
              <div className="relative">
                <div className="bg-slate-950 rounded-2xl p-4 pr-12 font-mono text-[11px] text-indigo-400 overflow-x-auto whitespace-nowrap scrollbar-none border border-slate-900 select-all min-h-[48px] flex items-center">
                  {transformedUrl}
                </div>
                
                <button
                  onClick={handleCopyUrl}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-slate-900 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition-colors cursor-pointer border border-slate-800"
                  title="Copy generated URL to clipboard"
                >
                  {copiedUrl ? (
                    <Check className="w-4 h-4 text-emerald-500 animate-scale-in" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <span className="text-[10px] text-slate-400 font-medium leading-normal">
                  💡 Tap the copy button to copy this URL and use it in your inventory declarations!
                </span>
                
                <a
                  href={transformedUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-indigo-50 hover:bg-indigo-600 text-indigo-800 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border border-indigo-100/30"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
