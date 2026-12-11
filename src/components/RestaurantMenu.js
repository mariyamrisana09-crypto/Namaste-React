import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import { RESTAURANT_IMG } from "../utils/constants";
import useRestaurantMenu from "../utils/useRestaurant";

const RestaurantMenu = () => {

  const { resId } = useParams();
  console.log("resmenu= " + resId);
  
  const resInfo = useRestaurantMenu(resId);

  if(resInfo === null ) return <Shimmer />;

  const { itemCards } =
    resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card || {};
  console.log("itemC : ", itemCards);
  const {
    name,
    city,
    cloudinaryImageId,
    avgRating,
    cuisines,
    costForTwoMessage,
  } = resInfo?.cards[2]?.card?.card?.info || {};

  return (
    <div className="restaurant-menu-container">
      
      <div>
        <h1> {name} </h1>
        <img
          className="restaurent-menu-img"
          src={RESTAURANT_IMG + cloudinaryImageId}
        />
        <div>
            <h2>Menu</h2>
          <ul>
            {itemCards?.map((item) => (
              <li key={item.card.info.id}> {item.card.info.name} </li>
            ))}
          </ul>
        </div>
      </div>
      
    </div>
  );
};

export default RestaurantMenu;
