// importing react and supabase

import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
// States or memories for name to logo and reciving the prop of succesful register
const RegistrationForm = ({ onRegisterSuccess }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [phone, setPhone] = useState('');
  const [logo, setLogo] = useState(null);
  const [registering, setRegistering] = useState(false);

  // Memory for the category
  const categories = [
    'Retail', 'Technology', 'Healthcare', 'Food & Beverage',
    'Construction', 'Finance', 'Education', 'Services', 'Other'
  ];

  //  Handling a register
  const handleRegister = async (e) => { // async is used here because we are dealing with an external database
    e.preventDefault(); // prevent default is used here to prevent the default refresh behavior of the form
    if (!name || !category || !phone || !logo) { // if the name or category or phone or logo is not filled
      alert('Please fill all fields and select a logo'); // alert the user to fill all the fields and select a logo
      return; // return the function
    }

    // 
    setRegistering(true);
    try {
      const fileExt = logo.name.split('.').pop(); // Geting the file namethen spliting the file at the dot and then getting the last part of the file name
      const fileName = `${Math.random()}-${Date.now()}.${fileExt}`; // Generate a rundom math number and the current date time stamp to create a unique file name
      const filePath = `logos/${fileName}`; // Create a file path for the uploaded file

      const { error: uploadError } = await supabase.storage // Waiting for the file to be uploaded to the storage
        .from('business-logos') // targeting this place in supabase storage
        .upload(filePath, logo); // uploading the file to the storage

      if (uploadError) throw uploadError; // if failed then throw the uploadError

      const { data: { publicUrl } } = supabase.storage
        .from('business-logos') // targeting this storage to get the public url of the uploaded file
        .getPublicUrl(filePath); // getting the public url of the uploaded file from the filepath we created

      const { error: insertError } = await supabase
        .from('Addis link') // targets this table to insert the data
        .insert([{ name, category, phone, image_url: publicUrl }]); // inserting this datas including the public url to the image_url column

      if (insertError) throw insertError; // if insering failed or error then throw the catch inset error

      alert('Business Registered Successfully!'); // alerts the user for the registration success and then
      setName(''); // clean up the name input
      setCategory(''); // clean up the category input
      setPhone(''); // clean up the phone input
      setLogo(null); // clean up the logo input

      if (onRegisterSuccess) onRegisterSuccess(); // if registration is successful then call the onRegisterSuccess function that was passed as a prop from Home.jsx and then call the refreshKey to load the BusinessGrid with the new data
    } catch (error) { // catch the errors if any
      console.error('Registration error:', error.message);
      alert(`Registration failed: ${error.message}`);
    } finally { // then fainally set the loading false to either success or failure
      setRegistering(false);
    }
  };

  return (
    <section className="bg-white p-8 md:p-10 rounded-lg shadow-enterprise border-t-8 border-primary-blue mb-16">
      <h2 className="text-xl font-bold mb-6 text-primary-blue">Register New Business</h2>
      <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-end" onSubmit={handleRegister}> {/* a responsive grid layout and a function to call handleRegister by onSubmit (enter or clicking the button)*/}
        {/* a flexbox to put the label and the input together vertically*/}
        <div className="flex flex-col gap-2"> 
          <label htmlFor="name" className="text-sm font-semibold text-text-light">Business Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter name"
            className="p-3 border border-border-color rounded-md outline-none focus:border-primary-blue transition-colors"
            // the value of the input is the name state
            value={name} 
            // watching every change and updating the name state
            onChange={(e) => setName(e.target.value)} required 
          />
        </div>

        {/* a dropdown select menu rather than an input field*/}
        <div className="flex flex-col gap-2">
          <label htmlFor="category" className="text-sm font-semibold text-text-light">Category</label>
          <select
            id="category"
            className="p-3 border border-border-color rounded-md outline-none focus:border-primary-blue transition-colors bg-white"
            value={category}
            onChange={(e) => setCategory(e.target.value)} required
          > 
            {/* empety option value with a default 'Select Category' option*/}
            <option value="">Select Category</option> 
            {/* mapping the category menus with a key with there Category name and Value as a category*/}
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)} 
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className="text-sm font-semibold text-text-light">Phone Number</label>
          <input
            id="phone"
            type="tel" // tel is used to lead the user to the numpad on mobile devices
            placeholder="e.g. +251..."
            className="p-3 border border-border-color rounded-md outline-none focus:border-primary-blue transition-colors"
            value={phone}
            onChange={(e) => setPhone(e.target.value)} required
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="logo" className="text-sm font-semibold text-text-light">Business Logo</label>
          <input
            id="logo"
            type="file" // file is used to let the user upload a file
            accept="image/*" // accepting only image
            className="p-[9px] border border-border-color rounded-md outline-none focus:border-primary-blue transition-colors text-sm"
            onChange={(e) => setLogo(e.target.files[0])} required // targeting the first file in the files array
          />
        </div>

        <button
          type="submit"
          className="bg-primary-blue text-white px-6 py-3 rounded-md font-bold hover:bg-secondary-blue disabled:opacity-70 disabled:cursor-not-allowed transition-all"
          // disabling register button while registering
          disabled={registering} 
        >
          {/* a dynamic button text that changes based on the registering state*/}
          {registering ? 'Registering...' : 'Register Business'} 
        </button>
      </form>
    </section>
  );
};

export default RegistrationForm;
