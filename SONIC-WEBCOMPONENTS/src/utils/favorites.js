export function toggleFavorite(name) {
  const favorites = getFavorites();
  if (favorites.includes(name)) {
    localStorage.setItem('favorites', JSON.stringify(favorites.filter(n => n !== name)));
  } else {
    favorites.push(name);
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }
}

export function getFavorites() {
  return JSON.parse(localStorage.getItem('favorites') || '[]');
}
