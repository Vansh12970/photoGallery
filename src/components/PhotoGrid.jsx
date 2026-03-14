import PhotoCard from './PhotoCard'

const PhotoGrid = ({ photos }) => {
  if (photos.length === 0) {
    return (
      <div className="text-center text-gray-400 mt-16 text-lg">
        No photos found for that author.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {photos.map((photo) => (
        <PhotoCard key={photo.id} photo={photo} />
      ))}
    </div>
  )
}

export default PhotoGrid