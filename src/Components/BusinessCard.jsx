import React from 'react';

const BusinessCard = ({ business }) => { // receiving the business prop (the name, category, phone and image_url) from BusinessGrid.jsx
  return (
    /* styling the card*/
    <div className="bg-white rounded-lg shadow-sm overflow-hidden transition-all duration-200 border border-border-color hover:-translate-y-1 hover:shadow-enterprise"> 
      {/* styling the image container*/}
      <div className="h-44 bg-slate-100 flex items-center justify-center overflow-hidden"> 
        <img src={business.image_url} 
          alt={business.name} 
          className="max-w-full max-h-full object-cover" /> {/* styling the image to fit in the card*/}
      </div>
      {/* styling the content container*/}
      <div className="p-6"> 
        {/* Displaying and styling the category*/}
        <span className="inline-block text-xs font-semibold bg-sky-100 text-sky-700 px-3 py-1 rounded-full mb-3"> 
          {business.category}
        </span>
        {/* Displaying and styling the name*/}
        <h3 className="text-lg font-bold text-primary-blue mb-1 leading-tight"> 
          {business.name}
        </h3>
        {/* Displaying and styling the phone number*/}
        <div className="flex items-center gap-2 text-sm text-text-light"> 
          <span>📞</span> {business.phone}
        </div>
      </div>
    </div>
  );
};

export default BusinessCard;
