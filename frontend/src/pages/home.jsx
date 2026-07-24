import MovieCard from "../components/MovieCard";
import { FcSearch } from "react-icons/fc";

function Home() {

    const [searchQuery, setSearchQuery] = useState()

    const movies = [
        { id: 1, title: "John Wick", release_date: "2018" },
        { id: 2, title: "Winners & Sinners", release_date: "1988" },
        { id: 3, title: "Commando", release_date: "1990" },
        { id: 4, title: "The Conjouring 2", release_date: "2018" },
    ]

    const handleSearch = () => { };  // Search Form

    return (
        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input 
                type="text" 
                placeholder="Search for movies..." 
                className="search-input"
                />
                <button type="submit" className="search-button">
                    <FcSearch />
                </button>
            </form>

            <div className="movies-grid">
                {movies.map((movie) => (
                    <MovieCard movie={movie} key={movie.id} />
                ))}
            </div>
        </div>
    );
}

export default Home;
