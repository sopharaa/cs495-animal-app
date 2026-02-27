import Image from "next/image";
import Header from "../components/layout/Header";
import { getBreeds } from "../services/dogdb"
import DogList from "../components/dog/DogList"
export default async function Home() {
    const data = await getBreeds()

  // 1️⃣ convert object → array of breed names
  const breeds = Object.keys(data.message).slice(0, 100)

  // 2️⃣ build dog objects (image will be fetched later)
  const dogs = breeds.map((breed) => ({
    breed,
  }))
  return (
   <div>
      <Header />
        <br /><br /><br />
      <div className="container mt-4">
        <div className="row">
          <DogList dogs={dogs} />
        </div>
      </div>
    </div>
  );
}
