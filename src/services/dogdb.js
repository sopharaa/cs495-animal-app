const BASE_URL = "https://dog.ceo/api"

export async function getBreeds() {
  const res = await fetch(`${BASE_URL}/breeds/list/all`)
  return res.json()
}

export async function getBreedImages(breed) {
  const res = await fetch(`${BASE_URL}/breed/${breed}/images`)
  return res.json()
}
