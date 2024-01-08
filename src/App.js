import './App.css';
import React, { useEffect } from 'react';
import Footer from './Pages/Footer/Footer';
import Navbar from './Pages/Navbar/Navbar';
import Routing from './Pages/Routes';
import { useDispatch, useSelector } from 'react-redux';
import { getCurrentUser } from './store/main';
import { getMyProfile, getMyMessages } from './store/setProfile';

function App() {
  const isAuth = useSelector(state => !!state.main.userId)

  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(getCurrentUser())
  }, [dispatch])
  useEffect(() => {
    if (isAuth) {
      dispatch(getMyProfile())
      dispatch(getMyMessages())
    }
  }, [dispatch, isAuth])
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
