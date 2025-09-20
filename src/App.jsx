import Countries from "./components/countries/Countries";
import "./App.css";
import { Suspense } from "react";
function App() {
  const countryFetch = fetch("https://openapi.programming-hero.com/api/all").then((res) => res.json());
  return (
    <>
      <Suspense fallback={<h1>Loading...</h1>}>
        <Countries countryFetch={countryFetch}></Countries>
      </Suspense>
    </>
  );
}

export default App;
