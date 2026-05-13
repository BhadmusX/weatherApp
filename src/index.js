import { getweather } from "./API.js";
import { processJson } from "./API.js";
import { renderweather } from "./UI.js";
import { getbackgroundimage } from "./API.js";
import "./style.css";
import '@fortawesome/fontawesome-free/css/all.min.css';
export const searchinput = document.querySelector("#searchinput");
const searchbtn = document.querySelector("#search-btn");
searchinput.addEventListener("keydown", (e) => {
    if(e.key === "Enter"){
    const searchitem = searchinput.value.trim();
    if(!searchitem.trim()) {
        searchinput.setCustomValidity("please enter a city")
    } else {
        searchinput.setCustomValidity("");
    }
    processJson(searchitem).then(response => {
        console.log(response);
        renderweather(response)});
    searchinput.value = "";

    const condition = processJson(searchitem).then(response => { return response});
    getbackgroundimage(condition.conditions)
    }
});



