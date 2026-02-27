import Link from "next/link"

export default async function DogCard({ breed }) {
  const res = await fetch(
    `https://dog.ceo/api/breed/${breed}/images/random`
  )
  const data = await res.json()

  return (
    <Link
      href={`/dog/${breed}`}
      className="text-decoration-none text-dark "
    >
      <div className="card shadow h-100">
        <img
          src={data.message}
          className="card-img-top"
          alt={breed}
          style={{ height: "250px", objectFit: "cover" }}
        />

        <div className="card-body text-center">
          <h5 className="card-title text-capitalize">
            {breed}
          </h5>
        </div>
      </div>
    </Link>
  )
}
