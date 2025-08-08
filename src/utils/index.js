export const createPageUrl = (pageName) => {
  const pageMap = {
    'Home': '/',
    'Browse': '/browse',
    'Dashboard': '/dashboard',
    'Product': '/product',
  };
  return pageMap[pageName] || '/';
};

export const formatPrice = (price) => {
  if (price === 0) return "Free";
  return new Intl.NumberFormat('en-US', { 
    style: 'currency', 
    currency: 'USD' 
  }).format(price);
};

export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ');
};
