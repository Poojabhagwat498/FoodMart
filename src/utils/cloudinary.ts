/**
 * Cloudinary Integration Utility
 * Supports dynamic URL building, image transformations, and direct unsigned client-side uploads.
 */

export interface CloudinaryTransformations {
  width?: number;
  height?: number;
  crop?: 'fill' | 'fit' | 'limit' | 'scale' | 'thumb';
  gravity?: 'auto' | 'face' | 'center' | 'north' | 'south';
  quality?: 'auto' | 'auto:good' | 'auto:best' | 'auto:eco' | number;
  format?: 'auto' | 'webp' | 'png' | 'jpg' | 'svg';
  effect?: 'grayscale' | 'sepia' | 'blur:200' | 'blur:500' | 'vignette' | 'blackwhite';
  radius?: 'max' | number;
}

// Read configuration from Vite environment variables
export const CLOUDINARY_CONFIG = {
  cloudName: (import.meta as any).env.VITE_CLOUDINARY_CLOUD_NAME || 'demo',
  uploadPreset: (import.meta as any).env.VITE_CLOUDINARY_UPLOAD_PRESET || 'unsigned_preset',
};

/**
 * Generates an optimized, transformed Cloudinary Delivery URL.
 * Works with public IDs or standard Cloudinary URLs.
 * 
 * @param source - Either a Cloudinary Public ID (e.g., "sample") or an existing Cloudinary URL
 * @param transformations - Map of transformations to apply
 */
export function getCloudinaryUrl(source: string, transformations: CloudinaryTransformations = {}): string {
  if (!source) return '';

  // 1. Extract cloud name and public ID if a full Cloudinary URL is supplied
  let cloudName = CLOUDINARY_CONFIG.cloudName;
  let publicId = source;

  const urlPattern = /res\.cloudinary\.com\/([^/]+)\/image\/upload\/(?:v\d+\/)?(?:[^/]+\/)*(.*)$/;
  const match = source.match(urlPattern);

  if (match) {
    cloudName = match[1];
    publicId = match[2];
    // Remove file extension from publicId to let format transform handle it cleanly
    publicId = publicId.replace(/\.[^/.]+$/, '');
  }

  // 2. Build the transformation segment
  const segments: string[] = [];

  if (transformations.width) segments.push(`w_${transformations.width}`);
  if (transformations.height) segments.push(`h_${transformations.height}`);
  if (transformations.crop) segments.push(`c_${transformations.crop}`);
  if (transformations.gravity) segments.push(`g_${transformations.gravity}`);
  if (transformations.quality) segments.push(`q_${transformations.quality}`);
  if (transformations.format) segments.push(`f_${transformations.format}`);
  if (transformations.effect) segments.push(`e_${transformations.effect}`);
  if (transformations.radius) segments.push(`r_${transformations.radius}`);

  // Default optimizations if not specified
  if (!transformations.quality) segments.push('q_auto');
  if (!transformations.format) segments.push('f_auto');

  const transformationString = segments.length > 0 ? segments.join(',') : '';

  // 3. Assemble the final delivery URL
  return `https://res.cloudinary.com/${cloudName}/image/upload/${transformationString ? transformationString + '/' : ''}${publicId}`;
}

/**
 * Checks if a string is a valid Cloudinary URL.
 */
export function isCloudinaryUrl(url: string): boolean {
  return /res\.cloudinary\.com\/[^/]+\/image\/upload\//.test(url);
}

/**
 * Response returned from a successful Cloudinary Upload API call.
 */
export interface CloudinaryUploadResponse {
  asset_id: string;
  public_id: string;
  version: number;
  width: number;
  height: number;
  format: string;
  resource_type: string;
  created_at: string;
  bytes: number;
  secure_url: string;
}

/**
 * Direct unsigned client-side upload to Cloudinary.
 * Requires an unsigned Upload Preset to be configured in your Cloudinary account.
 * 
 * @param file - The image File or Blob to upload
 * @param onProgress - Optional callback function to track progress percent
 */
export async function uploadToCloudinary(
  file: File | Blob,
  onProgress?: (percent: number) => void
): Promise<CloudinaryUploadResponse> {
  const { cloudName, uploadPreset } = CLOUDINARY_CONFIG;

  if (cloudName === 'demo' || uploadPreset === 'unsigned_preset') {
    // Graceful simulated delay to test UI workflows in local sandboxes without requiring active credentials
    return new Promise((resolve, reject) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        if (onProgress) onProgress(progress);
        
        if (progress >= 100) {
          clearInterval(interval);
          // Return a structured simulated response using high-resolution food assets from Unsplash
          resolve({
            asset_id: `simulated_asset_${Math.random().toString(36).substr(2, 9)}`,
            public_id: 'sample_food_item',
            version: 123456789,
            width: 800,
            height: 600,
            format: 'jpg',
            resource_type: 'image',
            created_at: new Date().toISOString(),
            bytes: file.size || 102400,
            secure_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
          });
        }
      }, 150);
    });
  }

  // Real upload fetch request
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        const percent = Math.round((event.loaded / event.total) * 100);
        onProgress(percent);
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const response = JSON.parse(xhr.responseText);
          resolve(response);
        } catch (err) {
          reject(new Error('Failed to parse Cloudinary response json'));
        }
      } else {
        reject(new Error(xhr.responseText || 'Failed to upload image to Cloudinary'));
      }
    };

    xhr.onerror = () => {
      reject(new Error('Network connection error during Cloudinary upload'));
    };

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);

    xhr.send(formData);
  });
}
