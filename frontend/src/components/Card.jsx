export default function Card({ game }) {
  return (
    <div className="w-full mx-auto max-w-sm bg-[rgb(20,20,100)] shadow-2xl border-2 border-blue-300 transition duration-200">
      <figure>
        <img
          src={game.image}
          alt="game image"
          className="w-full h-124 object-cover"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{game.name}</h2>
        <ul>
          <li>{game.app}</li>
          <li>{game.place}</li>
          <li>From ${game.starter_price}</li>
          <li>${game.discounted_price}</li>
          <li className="text-green-500">Cashback: ${game.cashback}</li>
          <li>♡{game.favorites_count}</li>
        </ul>
      </div>
    </div>
  );
}
