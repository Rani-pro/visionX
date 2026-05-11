/**
 * Image Configuration
 * Central location for all image URLs and fallback images
 * Update URLs here to change images across the entire app
 */

// Placeholder service configuration - using via.placeholder.com for better reliability
const PLACEHOLDER_SERVICE = 'https://via.placeholder.com';

// Default fallback images
export const FALLBACK_IMAGES = {
  glasses: `${PLACEHOLDER_SERVICE}/200x80/6C63FF/FFFFFF?text=Glasses`,
  product: `${PLACEHOLDER_SERVICE}/200x150/6C63FF/FFFFFF?text=Product`,
  user: `${PLACEHOLDER_SERVICE}/400x400/6C63FF/FFFFFF?text=User`,
  cartItem: `${PLACEHOLDER_SERVICE}/80x60/6C63FF/FFFFFF?text=Item`,
};

// Glass frame images for AR try-on
export const GLASS_FRAME_IMAGES = {
  aviator: `${PLACEHOLDER_SERVICE}/200x80/6C63FF/FFFFFF?text=Aviator`,
  round: `${PLACEHOLDER_SERVICE}/200x80/48BB78/FFFFFF?text=Round`,
  square: `${PLACEHOLDER_SERVICE}/200x80/F6AD55/FFFFFF?text=Square`,
  wayfarer: `${PLACEHOLDER_SERVICE}/200x80/FC8181/FFFFFF?text=Wayfarer`,
  catEye: `${PLACEHOLDER_SERVICE}/200x80/4299E1/FFFFFF?text=Cat-Eye`,
  sport: `${PLACEHOLDER_SERVICE}/200x80/9F7AEA/FFFFFF?text=Sport`,
  clubmaster: `${PLACEHOLDER_SERVICE}/200x80/ED64A6/FFFFFF?text=Clubmaster`,
  oversized: `${PLACEHOLDER_SERVICE}/200x80/38B2AC/FFFFFF?text=Oversized`,
  geometric: `${PLACEHOLDER_SERVICE}/200x80/ECC94B/FFFFFF?text=Geometric`,
  vintage: `${PLACEHOLDER_SERVICE}/200x80/ED8936/FFFFFF?text=Vintage`,
  rectangular: `${PLACEHOLDER_SERVICE}/200x80/667EEA/FFFFFF?text=Rectangular`,
  hexagonal: `${PLACEHOLDER_SERVICE}/200x80/F687B3/FFFFFF?text=Hexagonal`,
};

// Product recommendation images
export const PRODUCT_IMAGES = {
  aviator: `${PLACEHOLDER_SERVICE}/200x150/6C63FF/FFFFFF?text=Aviator`,
  wayfarer: `${PLACEHOLDER_SERVICE}/200x150/48BB78/FFFFFF?text=Wayfarer`,
  sport: `${PLACEHOLDER_SERVICE}/200x150/F6AD55/FFFFFF?text=Sport`,
  catEye: `${PLACEHOLDER_SERVICE}/200x150/FC8181/FFFFFF?text=Cat-Eye`,
  round: `${PLACEHOLDER_SERVICE}/200x150/4299E1/FFFFFF?text=Round`,
  rectangle: `${PLACEHOLDER_SERVICE}/200x150/9F7AEA/FFFFFF?text=Rectangle`,
};

// Log configuration on module load
console.log('[Image Config] Placeholder service:', PLACEHOLDER_SERVICE);
console.log('[Image Config] Fallback images configured:', Object.keys(FALLBACK_IMAGES).length);
console.log('[Image Config] Glass frame images configured:', Object.keys(GLASS_FRAME_IMAGES).length);

/**
 * Helper function to get image with fallback
 * @param {string} imageUrl - Primary image URL
 * @param {string} fallbackType - Type of fallback image (glasses, product, user, cartItem)
 * @returns {object} Image source object with URI
 */
export const getImageSource = (imageUrl, fallbackType = 'glasses') => {
  return {
    uri: imageUrl || FALLBACK_IMAGES[fallbackType],
  };
};

/**
 * Helper function to log image loading
 * @param {string} context - Context where image is being loaded (e.g., 'ARTryOn', 'ProductCard')
 * @param {string} imageUrl - URL being loaded
 * @param {boolean} success - Whether load was successful
 */
export const logImageLoad = (context, imageUrl, success = true) => {
  if (success) {
    console.log(`[${context}] Image loaded successfully:`, imageUrl);
  } else {
    console.log(`[${context}] Image load failed:`, imageUrl);
  }
};

/**
 * Common Image component props for error handling
 * Use this to ensure consistent error handling across all images
 * 
 * Usage:
 * <Image 
 *   source={{ uri: imageUrl }}
 *   {...getImageErrorHandlers('ScreenName', imageUrl, fallbackUrl)}
 * />
 */
export const getImageErrorHandlers = (context, imageUrl, fallbackUrl) => ({
  onError: (error) => {
    console.log(`[${context}] Image load error:`, error.nativeEvent?.error);
    console.log(`[${context}] Failed URL:`, imageUrl);
  },
  onLoad: () => {
    console.log(`[${context}] Image loaded successfully:`, imageUrl);
  },
  defaultSource: fallbackUrl ? { uri: fallbackUrl } : undefined,
});

export default {
  FALLBACK_IMAGES,
  GLASS_FRAME_IMAGES,
  PRODUCT_IMAGES,
  getImageSource,
  logImageLoad,
  getImageErrorHandlers,
};
