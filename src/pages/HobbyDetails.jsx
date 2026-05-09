import { useParams, useNavigate } from 'react-router-dom'

export default function HobbyDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  return (
    <div className="p-5">
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <h1 className="text-2xl mt-4">{id}</h1>
      <p>აქ დაწერე აღწერა ამ ჰობის შესახებ</p>
    </div>
  )
}