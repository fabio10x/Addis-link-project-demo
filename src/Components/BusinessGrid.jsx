import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '../supabaseClient';
import BusinessCard from './BusinessCard';

const BusinessGrid = ({ refreshTrigger }) => { // passed the prop here from Home.jsx for those states to be able to refresh the page
  const [businesses, setBusinesses] = useState([]); // Storing our business state here
  const [loading, setLoading] = useState(false); // Storing our loading state here starts at default false

  const fetchBusinesses = useCallback(async () => { // useCallback is used here to memoize the fetchBusinesses function so that it is not recreated on every render
    setLoading(true); // set the loading state to true
    try {
      const { data, error } = await supabase
        .from('Addis link') // traget this name of the table in supabase
        .select('*') // Select all the data from the table
        .order('created_at', { ascending: false }); // order the data by the created_at column in descending order

      if (error) throw error;
      setBusinesses(data || []); // set the Businesses state with the data or an empety array if there is an error or no data
    } catch (error) {
      console.error('Error fetching businesses:', error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBusinesses(); // fetching the Busienss here
  }, [fetchBusinesses, refreshTrigger]); // watching over the fetchBusinesses function and the refreshTrigger prop to fetch the data again

  if (loading && businesses.length === 0) {  // if the loading state is true and the businesses array is empty return
    return <div className="text-center py-8 text-primary-blue">Loading directory...</div>; // then return this
  }

  return (
    <main> {/* main container for the business grid*/}
      <h2 className="text-2xl font-bold mb-6 text-primary-blue">Business Directory</h2> {/* styled heading*/}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"> {/* styled responsive grid*/}
        {businesses.length > 0 ? (
          businesses.map((biz) => <BusinessCard key={biz.id} business={biz} />) // mapping over the businesses array and then rendering the BusinessCard component with the key and business props for each business IF BUSINESS IS OVER 0
        ) : ( // If not (else) return this
          <div className="text-center py-16 text-text-light col-span-full"> {/* style for the text*/}
            No businesses found. Be the first to register! {/* the text*/}
          </div>
        )}
      </div>
    </main>
  );
};

export default BusinessGrid;
