import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useAuth } from '../AuthContext';
import { motion } from 'framer-motion';
import { Upload, Star, Trash2 } from 'lucide-react';

interface Image {
  id: number;
  image_url: string;
  is_featured: boolean;
}

const Settings: React.FC = () => {
  const { session } = useAuth();
  const [images, setImages] = useState<Image[]>([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (session) {
      getImages();
    }
  }, [session]);

  const getImages = async () => {
    const { data, error } = await supabase.from('images').select('*');
    if (error) {
      console.error('Error fetching images:', error);
    } else {
      setImages(data);
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true);
      if (!e.target.files || e.target.files.length === 0) {
        throw new Error('You must select an image to upload.');
      }

      const file = e.target.files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('ApartmentsPictures')
        .upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }

      const { data: { publicUrl } } = supabase.storage.from('ApartmentsPictures').getPublicUrl(filePath);

      const { error: insertError } = await supabase
        .from('images')
        .insert([{ image_url: publicUrl, is_featured: false }]);

      if (insertError) {
        throw insertError;
      }

      getImages();
    } catch (error: any) {
      alert(error.message);
    } finally {
      setUploading(false);
    }
  };

  const deleteImage = async (id: number, imageUrl: string) => {
    try {
      const imageName = imageUrl.split('/').pop();
      if (!imageName) return;

      const { error: storageError } = await supabase.storage
        .from('ApartmentsPictures')
        .remove([imageName]);
      if (storageError) throw storageError;

      const { error: dbError } = await supabase.from('images').delete().eq('id', id);
      if (dbError) throw dbError;

      getImages();
    } catch (error: any) {
      alert(error.message);
    }
  };

  const toggleFeatured = async (id: number, is_featured: boolean) => {
    try {
      const { error } = await supabase
        .from('images')
        .update({ is_featured: !is_featured })
        .eq('id', id);
      if (error) throw error;
      getImages();
    } catch (error: any) {
      alert(error.message);
    }
  };

  if (!session) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600 text-lg">Please log in to access this page.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Header with Background */}
      <div className="relative h-[40vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
          alt="Settings"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        <div className="absolute inset-0 flex items-center justify-center px-8 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-light text-white mb-4">Admin Settings</h1>
            <p className="text-white/80 font-light text-lg">Manage your apartment gallery and featured listings</p>
          </motion.div>
        </div>
      </div>

      <div className="bg-gray-50 py-16 px-8 md:px-16">
        <div className="max-w-7xl mx-auto">

        {/* Upload Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white p-8 rounded-lg shadow-lg mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <Upload className="w-6 h-6 text-amber-500" />
            <h2 className="text-2xl font-light">Upload New Image</h2>
          </div>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-amber-400 transition-colors">
            <input
              id="upload"
              type="file"
              accept="image/*"
              onChange={handleUpload}
              disabled={uploading}
              className="hidden"
            />
            <label
              htmlFor="upload"
              className="cursor-pointer inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-amber-500 transition-all duration-300 font-light"
            >
              <Upload className="w-5 h-5" />
              {uploading ? 'Uploading...' : 'Choose Image'}
            </label>
            <p className="text-gray-500 text-sm mt-4 font-light">Upload high-quality apartment images</p>
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <div>
          <h2 className="text-2xl font-light mb-6 flex items-center gap-2">
            <span>Gallery Management</span>
            <span className="text-sm text-gray-500 font-light">({images.length} images)</span>
          </h2>
          
          {images.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {images.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={image.image_url}
                      alt="Apartment"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Overlay Controls */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-4 flex gap-2">
                      <button
                        onClick={() => toggleFeatured(image.id, image.is_featured)}
                        className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-light transition-all duration-300 ${
                          image.is_featured
                            ? 'bg-amber-500 text-white'
                            : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
                        }`}
                      >
                        <Star className={`w-4 h-4 ${image.is_featured ? 'fill-white' : ''}`} />
                        {image.is_featured ? 'Featured' : 'Feature'}
                      </button>
                      <button
                        onClick={() => deleteImage(image.id, image.image_url)}
                        className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition-all duration-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Featured Badge */}
                  {image.is_featured && (
                    <div className="absolute top-3 right-3">
                      <div className="bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                        <Star className="w-3 h-3 fill-white" />
                        Featured
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-lg shadow-lg">
              <Upload className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg font-light">No images uploaded yet</p>
              <p className="text-gray-400 text-sm font-light mt-2">Upload your first apartment image to get started</p>
            </div>
          )}
        </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
