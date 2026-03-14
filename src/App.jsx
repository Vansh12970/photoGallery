import { useState, useCallback, useMemo } from 'react'
import useFetchPhotos from './hooks/useFetchPhotos'
import SearchBar from './components/SearchBar'
import PhotoGrid from './components/PhotoGrid'

const App = () => {
  const { photos, loading, error } = useFetchPhotos()
  const [searchQuery, setSearchQuery] = useState('')
  const handleSearchChange = useCallback((value) => {
    setSearchQuery(value)
  }, [])

  const filteredPhotos = useMemo(() => {
    const query = searchQuery.toLowerCase().trim()
    if (!query) return photos
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(query)
    )
  }, [photos, searchQuery])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-pink-500 tracking-tight">
            Photo Gallery
          </h1>
          <span className="text-sm text-gray-400 hidden sm:block">
            Powered by Picsum Photos
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <SearchBar value={searchQuery} onChange={handleSearchChange} />

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center mt-24 gap-4">
            <div className="w-12 h-12 border-4 border-pink-400 border-t-transparent rounded-full animate-spin" />
            <p className="text-gray-400 text-sm">Fetching photos.</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="max-w-md mx-auto mt-16 bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
            <p className="text-red-500 font-semibold text-lg">Something went wrong.</p>
            <p className="text-red-400 text-sm mt-2">{error}</p>
          </div>
        )}

        {/* Photo Grid */}
        {!loading && !error && (
          <>
            <p className="text-sm text-gray-400 mb-4">
              Showing {filteredPhotos.length} of {photos.length} photos
            </p>
            <PhotoGrid photos={filteredPhotos} />
          </>
        )}
      </main>
    </div>
  )
}

export default App