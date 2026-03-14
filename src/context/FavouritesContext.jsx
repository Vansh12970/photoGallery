import { createContext, useContext, useReducer, useEffect } from 'react'

const FavouritesContext = createContext()

const getInitialState = () => {
  try {
    const stored = localStorage.getItem('favourites')
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

const favouritesReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_FAVOURITE': {
      const alreadyFavourited = state.includes(action.payload)
      if (alreadyFavourited) {
        return state.filter((id) => id !== action.payload)
      } else {
        return [...state, action.payload]
      }
    }
    default:
      return state
  }
}

export const FavouritesProvider = ({ children }) => {
  const [favourites, dispatch] = useReducer(favouritesReducer, [], getInitialState)

  useEffect(() => {
    localStorage.setItem('favourites', JSON.stringify(favourites))
  }, [favourites])

  const toggleFavourite = (id) => {
    dispatch({ type: 'TOGGLE_FAVOURITE', payload: id })
  }

  return (
    <FavouritesContext.Provider value={{ favourites, toggleFavourite }}>
      {children}
    </FavouritesContext.Provider>
  )
}

export const useFavourites = () => {
  return useContext(FavouritesContext)
}