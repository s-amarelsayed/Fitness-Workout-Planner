export default function StatCard({ title, value, description }) {
    return <div className="card stat-card"><h2>{title}</h2><p className="number">{value}</p><p>{description}</p></div>;
}
