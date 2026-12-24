export default function GymList({ gyms }) {
    return (
        <ul className="gym-list">
            {gyms.map((gym) => <li key={gym.id}><strong>{gym.name}</strong><span>{gym.area}</span></li>)}
            </ul>
    );
}