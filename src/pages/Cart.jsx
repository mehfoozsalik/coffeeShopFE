import React, { useEffect, useLayoutEffect, useRef } from "react";
import CommonHero from "../components/CommonHero/CommonHero";
import FoodMenuItem from "../components/FoodMenu/FoodMenuItem";
import SectionTitle from "../components/SectionTitle/SectionTitle";
import { imageZoomInOut } from "../helper/main";
import foodmenulist from "../dataJson/foodmenulist.json";
import FoodMenuHome from "../components/FoodMenu/FoodMenu";
import { ButtonCommon } from "../components/Button/Button";

export default function Cart() {
  const foodMenu = [
    {
      title: "Spaghetti alla Carbonara",
      price: 49,
      image: "/assets/img/itemShow/item-show.png",
      subTitle: "Spaghetti alla Carbonara",
      priceSubTitle: "Extra free juice",
    },
    {
      title: "Spaghetti alla Carbonara",
      price: 49,
      image: "/assets/img/itemShow/item-show_2.png",
      subTitle: "Spaghetti alla Carbonara",
      priceSubTitle: "Extra free juice",
    },
    {
      title: "Spaghetti alla Carbonara",
      price: 49,
      image: "/assets/img/itemShow/item-show.png",
      subTitle: "Spaghetti alla Carbonara",
      priceSubTitle: "Extra free juice",
    },
    {
      title: "Spaghetti alla Carbonara",
      price: 49,
      image: "/assets/img/itemShow/item-show_2.png",
      subTitle: "Spaghetti alla Carbonara",
      priceSubTitle: "Extra free juice",
    },
    {
      title: "Spaghetti alla Carbonara",
      price: 49,
      image: "/assets/img/itemShow/item-show.png",
      subTitle: "Spaghetti alla Carbonara",
      priceSubTitle: "Extra free juice",
    },
    {
      title: "Spaghetti alla Carbonara",
      price: 49,
      image: "/assets/img/itemShow/item-show_2.png",
      subTitle: "Spaghetti alla Carbonara",
      priceSubTitle: "Extra free juice",
    },
    {
      title: "Spaghetti alla Carbonara",
      price: 49,
      image: "/assets/img/itemShow/item-show.png",
      subTitle: "Spaghetti alla Carbonara",
      priceSubTitle: "Extra free juice",
    },
    {
      title: "Spaghetti alla Carbonara",
      price: 49,
      image: "/assets/img/itemShow/item-show_2.png",
      subTitle: "Spaghetti alla Carbonara",
      priceSubTitle: "Extra free juice",
    },
    {
      title: "Spaghetti alla Carbonara",
      price: 49,
      image: "/assets/img/itemShow/item-show.png",
      subTitle: "Spaghetti alla Carbonara",
      priceSubTitle: "Extra free juice",
    },
    {
      title: "Spaghetti alla Carbonara",
      price: 49,
      image: "/assets/img/itemShow/item-show_2.png",
      subTitle: "Spaghetti alla Carbonara",
      priceSubTitle: "Extra free juice",
    },
  ];
  const [price, setPrice] = React.useState(0);
  useEffect(() => {
    if (foodMenu.length > 0) {
      let total = 0;
      foodMenu.forEach((item) => {
        total += item.price;
      });
      setPrice(total);
    }
  }, []);
  return (
    <div>
      <CommonHero title={"Cart Detail"} link={"/"} />
      <div className="container">
        <div className="ak-height-65 ak-height-lg-30"></div>
        <div className="d-flex justify-content-between flex-wrap gap-5 gap-md-0">
          <div className="ak-menu-list style-2">
            {foodMenu.map((item, index) => {
              return <FoodMenuItem key={index} data={item} />;
            })}
            <div>
              <h4>Total Price</h4>
              <hr />
              price: ${price}
            </div>
            <div className="text-md-center">
              <ButtonCommon to="/menu">Place Order</ButtonCommon>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
