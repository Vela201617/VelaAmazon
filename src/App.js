import './App.css';
import React, { useEffect } from 'react'
import Header from './Header'
import Home from './Home'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Checkout from './Checkout'
import Login from './Login';
import { auth } from './firebase';
import { useStateValue } from './StateProvider';
import Payment from './Payment';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';

const promise = loadStripe("pk_test_51Ry91LRpcgyqEDqyoplHKXidX3WfBzEIE1rPo4rqcD2BLMogTSnw6mOrr4rKwnOviVGvDL5qGRYGz9XcHAAkw8CW000Px5Fp3Z");

function App() {

  const [, dispatch] = useStateValue();

  useEffect(() => {
    
    auth.onAuthStateChanged(authUser => {
      console.log('THE USER IS >>> ', authUser);

      if (authUser) {
        // User is logged in
        dispatch({
          type: 'SET_USER',
          user: authUser,
        });
      } else {
        // User is logged out
        dispatch({
          type: 'SET_USER',
          user: null,
        });
      }
    })
  }, [dispatch])

  return (
    <Router>
    <div className="app">
      {/* <Header /> */}
      <Routes>
        <Route path="/login" element={<><Login /></>} />
        <Route path="/checkout" element={<><Header /><Checkout /></>} />
        <Route path="/payment" element={<><Header /><Elements stripe={promise}><Payment /></Elements></>} />
        <Route path="/" element={<><Header /><Home /></>} />
       
      {/* Header */}
      {/* Home */}
      </Routes>
    </div>
    </Router>
  );
}

export default App;
