import productsData from './products.json';

export const products = productsData.products;

// Helper functions to filter products
export const getProductById = (id) => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category) => {
  return products.filter(product => product.category === category);
};

export const getProductsByBrand = (brand) => {
  return products.filter(product => product.brand.toLowerCase() === brand.toLowerCase());
};

export const getProductsByStyle = (style) => {
  return products.filter(product => product.style.includes(style));
};

export const getProductsByFaceShape = (faceShape) => {
  return products.filter(product => product.face_shape.includes(faceShape));
};

export const getProductsBySkinTone = (skinTone) => {
  return products.filter(product => product.skin_tone_compatibility.includes(skinTone));
};

export const getProductsByPriceRange = (minPrice, maxPrice) => {
  return products.filter(product => product.price >= minPrice && product.price <= maxPrice);
};

export default products;
