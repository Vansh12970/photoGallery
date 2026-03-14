import { useFavourites } from '../context/FavouritesContext'

const PhotoCard = ({ photo }) => {
  const { favourites, toggleFavourite } = useFavourites()
  const isFavourited = favourites.includes(photo.id)

  return (
    <div className="rounded-2xl overflow-hidden shadow-md bg-white hover:shadow-xl transition-shadow duration-300">
      <div className="relative">
        <img
          src={`https://picsum.photos/id/${photo.id}/400/300`}
          alt={`Photo by ${photo.author}`}
          className="w-full h-52 object-cover"
          loading="lazy"
        />
        <button
          onClick={() => toggleFavourite(photo.id)}
          aria-label={isFavourited ? 'Remove from favourites' : 'Add to favourites'}
          className="absolute top-3 right-3 bg-white bg-opacity-80 rounded-full p-2 shadow hover:scale-110 transition-transform duration-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isFavourited ? '#f43f5e' : 'none'}
            stroke={isFavourited ? '#f43f5e' : '#9ca3af'}
            strokeWidth="2"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
            />
          </svg>
        </button>
      </div>
      <div className="px-4 py-3">
        <p className="text-sm font-medium text-gray-800 truncate">{photo.author}</p>
        <p className="text-xs text-gray-400 mt-1">ID: {photo.id}</p>
      </div>
    </div>
  )
}

export default PhotoCard