import { loadingstate } from "./UI.js";
const apikey = "K9FNGUBZYLCU2ZYH4JXGQBFTN";

  let fetching = false;
   export async function getweather(searchitem) {

    loadingstate(true)
    try{
    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchitem}?key=${apikey}`);
    if(!response.ok) throw new Error(`Error: ${response.status}`);
    const result = await response.json();
    console.log(result);
    return result;
    } catch(err){
        if(!navigator.onLine){
            return { error: "No internet connection" };
        }
        return { error: err.message };
    } finally{
        loadingstate(false)
    }
}  

   export async function processJson(searchitem){
    const response = await getweather(searchitem);
      if(response.error){
        return { error: response.error };
    }
    return{
        temp: response.currentConditions.temp,
        conditions: response.currentConditions.conditions,
        icon: response.currentConditions.icon,
        humidity: response.currentConditions.humidity,
        windspeed: response.currentConditions.windspeed,
        feels_like: response.currentConditions.feelslike,
        current_location: response.address,
        sunrise: response.currentConditions.sunrise,
        sunset: response.currentConditions.sunset,
    }
   }

   export async function getbackgroundimage(conditions){
    try{
    const apikey = "QiqNnN22_eDxGjZfaPA-Dg_Yl66PCm_L7YNUpRWh-C0";
    const url = `https://api.unsplash.com/photos/random?query=${conditions}&orientation=landscape&client_id=${apikey}`;
    const response = await fetch(url);
    const result = await response.json();
    return result.urls.regular;
    } catch (err) {
        if(!navigator.onLine){
            return { error: "No internet connection" };
        }
        return { error: err.message };
    }
   }