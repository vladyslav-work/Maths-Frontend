import './App.css';
import React from 'react';
import Footer from './Pages/Footer/Footer';
import Navbar from './Pages/Navbar/Navbar';
import Routing from './Pages/Routes';

function App() {

    return (
        <div className="App">
            <nav>
                <Navbar />
            </nav>
            <main className="header-component">
                <Routing />
            </main>
            <footer>
                <Footer />
            </footer>
        </div>
    );
}

export default App;
