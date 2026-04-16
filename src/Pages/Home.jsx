// We are importing here React (useState) and the parent components

import React, { useState } from 'react';
import Header from '../components/Header';
import RegistrationForm from '../components/RegistrationForm';
import BusinessGrid from '../components/BusinessGrid';

// Here we got the refreshKey state
const Home = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  // Here we got the handleRegisterSucces fuction which will be triggerd when the form succesfully regester the data into supabase then it triggers the refreshKey
  const handleRegisterSuccess = () => {
    // Incrementing refreshKey triggers a re-fetch in BusinessGrid
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="container">
      <Header /> {/* Rendering the Header Component*/}
      <RegistrationForm onRegisterSuccess={handleRegisterSuccess} /> {/* Rendering the Register Form Compoentnt and then passing the handleRegisterSuccess function as a prop*/}
      <BusinessGrid refreshTrigger={refreshKey} /> {/* Rendering the Business Grid Component and passing the refreshKey as a prop*/}
    </div>
  );
};

export default Home;
