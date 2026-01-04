export default function Card({ game }) {
  return (
    <div className="w-full mx-auto max-w-sm bg-[rgb(34,18,80)] font-semibold shadow-2xl border-2 border-blue-300 transition duration-200">
      <figure className="relative">
        <img
          src={game.image}
          alt="game image"
          className="w-full h-124 object-cover"
        />

        {/* Cashback badge (separate) */}
        <span className="absolute bottom-12 bg-cyan-500 text-blue-950 font-bold px-7 py-2">
          CASHBACK
        </span>

        {/* Blurred app overlay */}
        <div className="absolute bottom-0 left-0 w-full bg-black/40 backdrop-blur-md px-4 py-1">
          <p className="text-center">{game.app}</p>
        </div>
      </figure>

      <div className="card-body">
        <h2 className="card-title">{game.name}</h2>
        <ul>
          <li className="text-cyan-500 uppercase">{game.place}</li>
          <li className="flex items-center gap-2 text-sm">
            <span className="text-gray-400">
              From $<span className="line-through">{game.starter_price}</span>
            </span>

            <span className="text-green-500 font-semibold">
              -
              {Math.round(
                ((game.starter_price - game.discounted_price) /
                  game.starter_price) *
                  100
              )}
              %
            </span>
          </li>

          <li>${game.discounted_price}</li>
          <li className="text-green-500">Cashback: ${game.cashback}</li>
          <li>♡ {game.favorites_count}</li>
        </ul>
      </div>
    </div>
  );
}
