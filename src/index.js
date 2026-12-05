import { panelDisplay } from "./panel.js";
import "./index.css";

async function apiQuery(location) {
  const response = await fetch("https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/" + location + "?unitGroup=us&contentType=json");
  const weatherData = await response.json();
  return weatherData;
}
const mainPanel = new panelDisplay(document.querySelector("#mainView"), apiQuery("08055"));
mainPanel.printResponse()

