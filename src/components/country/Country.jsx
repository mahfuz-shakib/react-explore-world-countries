import { useState } from "react";
import "./country.css";
const Country = ({ country, handleVisited, handleFlags, handleModal }) => {
  const [isVisited, setIsVisited] = useState(false);
  const {common, official }= country.name;
  const flag = country.flags.flags.png;
  const id = country.cca3.cca3;
  const name=common;
  const area = country.area.area;
  const population = country.population.population;

  // const currencies = Object.values(country.currencies.currencies);
  // const currency = currencies[0] && Object.values(currencies[0]);
  // console.log(currency);

  const handleClick = () => {
    const isCountryVisited = !isVisited;
    handleVisited(isCountryVisited);
    handleFlags({ id, name, flag, isCountryVisited });
    setIsVisited(isCountryVisited);
  };

  return (
    <div className="country">
      <img className="country-flag" src={flag} alt="" />
      <h2>{common}</h2>
      {/* <h3> ( {official} )</h3> */}

      <p>Area: {area} sq km</p>
      <p>Population: {population}</p>

      {/* {currency ? (
        <p>
          Currencies: {currency[0]} {currency[1]}
        </p>
      ) : (
        <p>Currencies: No Currencies exist</p>
      )} */}
      <div className="button-parent">
        <button onClick={handleClick} style={{ backgroundColor: isVisited && 'rgb(64,64,84)' }}>
          {isVisited ? "Visited" : "Not Visited"}
        </button>
        <button
          onClick={() => {
            handleModal(country);
          }}
        >
          See Details
        </button>
      </div>
    </div>
  );
};

export default Country;
