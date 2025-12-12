import { useSelector } from "react-redux";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

export default function Dashboard() {
  const ventes = useSelector(state => state.ventes.list);

  const data = ventes.slice(-7).map(v => ({
    name: v.produit,
    total: v.quantite * v.prix,
  }));

  return (
    <div style={{ padding: 40 }}>
      <h2>Dashboard</h2>

      <LineChart width={600} height={300} data={data}>
        <CartesianGrid stroke="#ddd" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="total" stroke="#007bff" />
      </LineChart>
    </div>
  );
}
