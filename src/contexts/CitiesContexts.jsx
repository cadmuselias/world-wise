import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useCallback,
} from "react";
import initialData from "../data/cities.json";

const CitiesContexts = createContext();

const initialState = {
  cities: [],
  isLoading: false,
  currentCity: {},
  error: "",
};
function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return {
        ...state,
        isLoading: true,
      };

    case "cities/loaded":
      return {
        ...state,
        isLoading: false,
        cities: action.payload,
      };

    case "city/load":
      return {
        ...state,
        isLoading: false,
        currentCity: action.payload,
      };

    case "city/created":
      return {
        ...state,
        isLoading: false,
        cities: [...state.cities, action.payload],
      };

    case "city/deleted":
      return {
        ...state,
        isLoading: false,
        cities: state.cities.filter((city) => city.id !== action.payload),
      };

    case "rejected":
      return { ...state, isLoading: false, error: action.payload };

    default:
      throw new Error("Unknown action type");
  }
}

function CitiesProvider({ children }) {
  const [{ cities, isLoading, currentCity }, dispatch] = useReducer(
    reducer,
    initialState
  );
  // const [cities, setCities] = useState([]);
  // const [isLoading, setIsLoading] = useState(false);
  // const [currentCity, setCurrentCity] = useState({});

  useEffect(() => {
    async function fetchCities() {
      dispatch({ type: "loading" });
      try {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        let citiesData = localStorage.getItem("cities");
        if (!citiesData) {
          citiesData = JSON.stringify(initialData.cities);
          localStorage.setItem("cities", citiesData);
        }

        dispatch({ type: "cities/loaded", payload: JSON.parse(citiesData) });
      } catch {
        dispatch({
          type: "rejected",
          payload: "There is an error loading cities...",
        });
      }
    }
    fetchCities();
  }, []);

  const getCity = useCallback(
    async function getCity(id) {
      if (id === currentCity.id) return;
      dispatch({ type: "loading" });
      try {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        const cities = JSON.parse(localStorage.getItem("cities")) || [];
        const city = cities.find((c) => c.id === id);

        if (city) {
          dispatch({ type: "city/load", payload: city });
        } else {
          throw new Error("City not found");
        }
      } catch {
        dispatch({
          type: "rejected",
          payload: "There is an error loading city...",
        });
      }
    },
    [currentCity.id]
  );

  async function createCity(newCity) {
    dispatch({ type: "loading" });
    try {
      const cities = JSON.parse(localStorage.getItem("cities")) || [];

      // Generate a random ID since we don't have a backend to do it
      const cityWithId = { ...newCity, id: crypto.randomUUID() };

      const storedCities = JSON.parse(localStorage.getItem("cities")) || [];
      const updatedCities = [...storedCities, cityWithId];
      localStorage.setItem("cities", JSON.stringify(updatedCities));

      dispatch({ type: "city/created", payload: cityWithId });
    } catch {
      dispatch({
        type: "rejected",
        payload: "There is an error create city...",
      });
    }
  }

  async function deleteCity(id) {
    dispatch({ type: "loading" });
    try {
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      const storedCities = JSON.parse(localStorage.getItem("cities")) || [];
      const updatedCities = storedCities.filter((city) => city.id !== id);
      localStorage.setItem("cities", JSON.stringify(updatedCities));

      dispatch({ type: "city/deleted", payload: id });
    } catch {
      dispatch({
        type: "rejected",
        payload: "There is an error deleting city data...",
      });
    }
  }

  return (
    <CitiesContexts.Provider
      value={{
        cities,
        isLoading,
        currentCity,
        getCity,
        createCity,
        deleteCity,
      }}
    >
      {children}
    </CitiesContexts.Provider>
  );
}

function useCities() {
  const context = useContext(CitiesContexts);
  return context;
}
export { CitiesProvider, useCities };
