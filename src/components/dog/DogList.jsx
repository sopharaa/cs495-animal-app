import DogCard from "./DogCard"

export default function DogList({ dogs }) {
  return (
    <>
      {dogs.map((dog) => (
        <div key={dog.breed} className="col-md-3 col-sm-6 mb-4">
          <DogCard breed={dog.breed} />
        </div>
      ))}
    </>
  )
}
