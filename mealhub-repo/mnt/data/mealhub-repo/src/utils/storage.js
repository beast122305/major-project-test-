export function getUserCollection(key, userId) {
  const data = JSON.parse(localStorage.getItem(key) || '{}');
  return data[userId] || [];
}

export function setUserCollection(key, userId, value) {
  const data = JSON.parse(localStorage.getItem(key) || '{}');
  data[userId] = value;
  localStorage.setItem(key, JSON.stringify(data));
}

export function getUserMap(key, userId) {
  const data = JSON.parse(localStorage.getItem(key) || '{}');
  return data[userId] || {};
}

export function setUserMap(key, userId, value) {
  const data = JSON.parse(localStorage.getItem(key) || '{}');
  data[userId] = value;
  localStorage.setItem(key, JSON.stringify(data));
}
