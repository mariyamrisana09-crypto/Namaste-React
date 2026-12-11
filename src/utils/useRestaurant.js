import {APP_RESTAURANT_MENU} from "./constants";
import { useEffect,useState } from "react";

const useRestaurantMenu = (resId) => {
 const [resInfo,setResInfo] = useState(null);
 console.log("resuse= " +APP_RESTAURANT_MENU + resId);
 
 useEffect(() =>{
    fetchData();
 },[]);

 const fetchData = async () =>{
    const data = await fetch(APP_RESTAURANT_MENU + resId);
    const json = await data.json();
    setResInfo(json.data);
  };
   return resInfo;
 }


export default useRestaurantMenu;