import { panelDisplay } from "./panel.js";
import { queryData } from "./data.js";
import "./index.css";

const apiQuery = new queryData;
await apiQuery.getQuery("08055");
const mainPanel = new panelDisplay(document.querySelector("#mainView"), apiQuery.result);
mainPanel.printResponse()
