// Importing react
import React from 'react';

const Header = () => {
  return (
    <header className="text-center mb-12 pb-4 border-b-4 border-primary-blue"> {/*style fot the header*/}
      <h1 className="text-4xl font-extrabold text-primary-blue uppercase tracking-wider">
        Addis Link
      </h1> {/* Style for the header text*/}
      <p className="text-text-light mt-2">Your Trusted Enterprise Business Directory</p> {/* styled paragragh*/}
    </header>
  );
};

export default Header;
