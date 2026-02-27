import Header from "../../../components/layout/Header"
import { getBreedImages } from "../../../services/dogdb"

export default async function DogDetail({
  params,
}: {
  params: Promise<{ breed: string }>
}) {
  const { breed } = await params
  const data = await getBreedImages(breed)

  return (
    <div>
      <Header />
    <br /><br /><br />
      <div className="container mt-4">
        <h1 className="text-capitalize mb-4">
          {breed} Dogs
        </h1>

        <div className="row">
          {data.message.slice(0, 12).map((img:string, index:number) => (
            <div key={index} className="col-md-3 mb-4">
              <img
                src={img}
                className="img-fluid rounded shadow"
                alt={breed}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
