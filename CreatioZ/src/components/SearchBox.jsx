import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SearchBox() {
  const [searchText, setSearchText] = useState('');
  const [targetId, setTargetId] = useState(''); 
  const navigate = useNavigate();

  const handleSelectChange = (e) => {
    const selectedValue = e.target.value;
    
    if (selectedValue) {
      const optionText = e.target.options[e.target.selectedIndex].text;
      setSearchText(optionText);
      setTargetId(selectedValue);
    } else {
      setSearchText('');
      setTargetId('');
    }
  };

  const handleSearchClick = () => {
    if (targetId) {
      navigate(`/services#${targetId}`);

      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          const navOffset = 90; 
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }, 150);
    }
  };

  return (
    <div className="search-card">
      {/* Search Input */}
      <input
        type="text"
        placeholder="Search services..."
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      {/* Category Dropdown */}
      <select onChange={handleSelectChange}>
        <option value="">Select Option</option>
        <option value="webdev">Development</option>
        <option value="marketing">Marketing</option>
        <option value="uiux">Design</option>
        <option value="brand">Branding & Identity</option>
        <option value="consult">Strategic Consulting</option>
      </select>

      {/* Search Button */}
      <button onClick={handleSearchClick}>
        Search
      </button>
    </div>
  );
}

export default SearchBox;