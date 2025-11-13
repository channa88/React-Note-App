export const saveData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};


export const getData = (key) => {
  const value = localStorage.getItem(key);
  return value ? JSON.parse(value) : null;
};


export const removeData = (key) => {
  localStorage.removeItem(key);
};