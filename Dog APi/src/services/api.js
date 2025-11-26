const BASE = "https://dog.ceo/api";

export async function getAllBreeds() {
  const res = await fetch(`${BASE}/breeds/list/all`);
  if (!res.ok) throw new Error("Error fetching breeds");
  return res.json(); // { status: 'success', message: { breed: [subbreeds...] } }
}

export async function getRandomImage() {
  const res = await fetch(`${BASE}/breeds/image/random`);
  if (!res.ok) throw new Error("Error fetching random image");
  return res.json(); // { status, message: imageUrl }
}

export async function getImagesByBreed(breed) {
  const res = await fetch(`${BASE}/breed/${breed}/images`);
  if (!res.ok) throw new Error("Error fetching images for breed");
  return res.json(); // { status, message: [imageUrls...] }
}

export async function getRandomByBreed(breed) {
  const res = await fetch(`${BASE}/breed/${breed}/images/random/6`);
  if (!res.ok) throw new Error("Error fetching random images for breed");
  return res.json(); // { status, message: [imageUrls...] }
}
