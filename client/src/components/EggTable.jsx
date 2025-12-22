import './table.css'

export default function EggTable({ data }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Eggs</th>
          <th>Price</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {data.map((e, i) => (
          <tr key={i}>
            <td>{e.name}</td>
            <td>{e.numberOfEggs}</td>
            <td>₹{e.price}</td>
            <td>{e.date.slice(0, 10)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
