import React, { use, useState } from "react";
import "./countries.css";
import Country from "../country/Country";
import CountryDetails from "../Country-Details/CountryDetails";

const countryFetch = fetch("https://openapi.programming-hero.com/api/all").then((res) => res.json());
const Countries = () => {
  const countryData = use(countryFetch);
  const countries = countryData.countries;

  const [visitedCount, setVisitedCount] = useState(0);
  const [visitedCountries, setVisitedCountries] = useState([]);
  const [showCountries, setShowCountries] = useState(countries);
  const [modal, setModal] = useState(false);
  const [modalCountry, setModalCountry] = useState({});

  const handleVisited = (isVisited) => {
    setVisitedCount((visitedCount) => (isVisited ? visitedCount + 1 : visitedCount - 1));
  };

  const handleFlags = (country) => {
    const { id, isCountryVisited } = country;
    if (isCountryVisited) {
      setVisitedCountries([...visitedCountries, country]);
    } else {
      const filteredCountries = visitedCountries.filter((country) => country.id !== id);
      setVisitedCountries([...filteredCountries]);
    }
  };

  const handleSearch = (e) => {
    const searchCountry = countries.filter((country) =>
      country.name.common.toLowerCase().trim().includes(e.target.value)
    );
    if (searchCountry.length) {
      setShowCountries(searchCountry);
    }
  };
  const handleByLanguage = (e) => {
    const englishCountries = countries.filter((country) => country.languages.languages[e.target.value]);
    if (englishCountries.length) {
      setShowCountries(englishCountries);
    }
  };

  const handleByPopulation = (e) => {
    const sortCountriesByPopulation = [...countries];
    if (e.target.value === "MinMax") {
      sortCountriesByPopulation.sort((c1, c2) => c1.population.population - c2.population.population);
    } else {
      sortCountriesByPopulation.sort((c1, c2) => c2.population.population - c1.population.population);
    }
    setShowCountries(sortCountriesByPopulation);
  };

  const handleByArea = (e) => {
    const sortCountriesByArea = [...countries];
    if (e.target.value === "MinMax") {
      sortCountriesByArea.sort((c1, c2) => c1.area.area - c2.area.area);
    } else {
      sortCountriesByArea.sort((c1, c2) => c2.area.area - c1.area.area);
    }
    setShowCountries(sortCountriesByArea);
  };

  const handleModal = (country) => {
    setModalCountry({ ...country });
    setModal(true);
  };

  return (
    <div>
      <div>
        <h1>Exploreeeee World Countries</h1>
        <h2>Total countries: {countries.length}</h2>
      </div>
      <div className="filter">
        <input className="filter-by" onChange={handleSearch} type="text" placeholder="Search country" />
        <select className="filter-by" onChange={handleByLanguage} name="" id="">
          <option value="">Select Language</option>
          <option value="eng">English</option>
          <option value="ara">Arabic</option>
          <option value="ben">Bangla</option>
        </select>
        <select className="filter-by" onChange={handleByPopulation} name="" id="">
          <option value="">Sort by population</option>
          <option value="MAxMin">Max-to-Min</option>
          <option value="MinMax">Min-to-Max</option>
        </select>
        <select className="filter-by" onChange={handleByArea} name="" id="">
          <option value="">sort by area</option>
          <option value="MAxMin">Max-to-Min</option>
          <option value="MinMax">Min-to-Max</option>
        </select>
      </div>
      <div className="countries-container">
        <div className="countries">
          {showCountries.map((country) => (
            <Country
              key={country.cca3.cca3}
              country={country}
              handleVisited={handleVisited}
              handleFlags={handleFlags}
              handleModal={handleModal}
            ></Country>
          ))}
        </div>
        <div className="visited-countries-container">
          <h3>Total visited country: {visitedCount}</h3>

          <div>
            {visitedCountries.map((country, index) => (
              <div key={index} className="visited-country">
                <img src={country.flag} width="125px" height="75px"></img>
                <p>{country.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {modal && <CountryDetails modalCountry={modalCountry} setModal={setModal}></CountryDetails>}
    </div>
  );
};

export default Countries;
