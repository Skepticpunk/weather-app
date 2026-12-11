import { panelDisplay } from "./panel.js";
import "./index.css";

function apiQuery(location) {
  const getQuery = async (location) => {
    const response = await fetch("https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" + location + "?unitGroup=us&contentType=json");
    const weatherData = await response.json();
    console.log(weatherData);
    return weatherData
  }.then(
    result => { return result },
    error => { return error }
  );
  return getQuery;
}
const mainPanel = new panelDisplay(document.querySelector("#mainView"), apiQuery("08055"));
mainPanel.printResponse()

