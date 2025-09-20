import React from "react";
import "./countryDetails.css";
const CountryDetails = ({ modalCountry, setModal }) => {
  console.log(modalCountry);
  const { area, flags, capital, continents, currencies, languages, name, population, region } = modalCountry;
  const { common, official } = name;
  const { png, alt } = flags.flags;
  const capitalCity = capital.capital[0];
  const continent = continents.continents[0];
  const populations = population.population;
  const areas = area.area;
  const regions = region.region;
  const Currencies = Object.values(currencies.currencies);
  const currency = Currencies[0] && Object.values(Currencies[0]);
  const language = Object.values(languages.languages);

  return (
    <>
      <div className="modal">
        <div className="modal-content">
          <h3>{common}</h3>
          <img className="image" src={png} alt={alt} />
          <div>
            <p>
              <span>Offical Name:</span> {official}
            </p>
            <p>
              <span>Capital:</span> {capitalCity}
            </p>
          </div>
          <div className="sharedStyle">
            <p className="sharedStyle-child">
              <span>Region:</span> {regions}
            </p>
            <p className="sharedStyle-child">
              <span>Continent:</span> {continent}
            </p>
          </div>
          <div className="sharedStyle">
            <p className="sharedStyle-child">
              <span>Popultaion:</span> {populations}
            </p>
            <p className="sharedStyle-child">
              <span>Area:</span> {areas}
            </p>
          </div>
          <div>
            {currency ? (
              <p className="sharedStyle-child2">
                <span>Currencies:</span> {currency[0]} {currency[1]}
              </p>
            ) : (
              <p className="sharedStyle-child2">
                <span>Currencies:</span> No Currencies exist
              </p>
            )}
          </div>
          <div className="sharedStyle2">
            <span>Languages:</span>
            {language.map((lang, index) => (
              <p className="sharedStyle-child3" key={index}>
                {lang}
              </p>
            ))}
          </div>

          <button className="close" onClick={() => setModal(false)}>
            close
          </button>
        </div>
      </div>
    </>
  );
};

export default CountryDetails;
