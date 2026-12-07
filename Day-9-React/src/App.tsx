import HotelList from "./components/HotelList";
import { hotels } from "./data/hotels";
import "./App.css";

function App() {
    return (
        <div className="app">
            <header>
                <h1>Perfect Stays</h1>
                <p>Find the perfect place to stay</p>
            </header>

            <main>
                <h2>Available Hotels</h2>
                <HotelList hotels={hotels} />
            </main>
        </div>
    );
}

export default App;