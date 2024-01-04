import './App.css';
import React, { useEffect } from 'react';
import Footer from './Pages/Footer/Footer';
import Navbar from './Pages/Navbar/Navbar';
import Routing from './Pages/Routes';
import { useDispatch } from 'react-redux';
import { getCurrentUser } from './store/main';

function App() {
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(getCurrentUser())
    }, [dispatch])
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
