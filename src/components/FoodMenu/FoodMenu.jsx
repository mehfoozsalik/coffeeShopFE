// import React from "react";
// import SectionTitle from "../SectionTitle/SectionTitle";
// import FoodMenuItem from "./FoodMenuItem";
// import { ButtonCommon } from "../Button/Button";

// const foodMenu = [
//   {
//     title: "Spaghetti alla Carbonara",
//     price: "$49",
//     image: "/assets/img/itemShow/item-show.png",
//     subTitle: "Spaghetti alla Carbonara",
//     priceSubTitle: "Extra free juice",
//   },
//   {
//     title: "Spaghetti alla Carbonara",
//     price: "$49",
//     image: "/assets/img/itemShow/item-show_2.png",
//     subTitle: "Spaghetti alla Carbonara",
//     priceSubTitle: "Extra free juice",
//   },
//   {
//     title: "Spaghetti alla Carbonara",
//     price: "$49",
//     image: "/assets/img/itemShow/item-show.png",
//     subTitle: "Spaghetti alla Carbonara",
//     priceSubTitle: "Extra free juice",
//   },
//   {
//     title: "Spaghetti alla Carbonara",
//     price: "$49",
//     image: "/assets/img/itemShow/item-show_2.png",
//     subTitle: "Spaghetti alla Carbonara",
//     priceSubTitle: "Extra free juice",
//   },
//   {
//     title: "Spaghetti alla Carbonara",
//     price: "$49",
//     image: "/assets/img/itemShow/item-show.png",
//     subTitle: "Spaghetti alla Carbonara",
//     priceSubTitle: "Extra free juice",
//   },
//   {
//     title: "Spaghetti alla Carbonara",
//     price: "$49",
//     image: "/assets/img/itemShow/item-show_2.png",
//     subTitle: "Spaghetti alla Carbonara",
//     priceSubTitle: "Extra free juice",
//   },
//   {
//     title: "Spaghetti alla Carbonara",
//     price: "$49",
//     image: "/assets/img/itemShow/item-show.png",
//     subTitle: "Spaghetti alla Carbonara",
//     priceSubTitle: "Extra free juice",
//   },
//   {
//     title: "Spaghetti alla Carbonara",
//     price: "$49",
//     image: "/assets/img/itemShow/item-show_2.png",
//     subTitle: "Spaghetti alla Carbonara",
//     priceSubTitle: "Extra free juice",
//   },
//   {
//     title: "Spaghetti alla Carbonara",
//     price: "$49",
//     image: "/assets/img/itemShow/item-show.png",
//     subTitle: "Spaghetti alla Carbonara",
//     priceSubTitle: "Extra free juice",
//   },
//   {
//     title: "Spaghetti alla Carbonara",
//     price: "$49",
//     image: "/assets/img/itemShow/item-show_2.png",
//     subTitle: "Spaghetti alla Carbonara",
//     priceSubTitle: "Extra free juice",
//   },
// ];

// export default function FoodMenuHome({ styleTwo, image = true }) {
//   return (
//     <section>
//       <div className="ak-height-150 ak-height-lg-60"></div>
//       <div className="container">
//         <SectionTitle
//           title={"Appetizers"}
//           subTitle={"Appetizers"}
//           tyle={"center"}
//         />
//         <div className="ak-height-65 ak-height-lg-30"></div>
//         {styleTwo == true ? (
//           <div className="d-flex justify-content-between flex-wrap gap-5 gap-md-0">
//             <div className="ak-menu-list style-2">
//               {foodMenu?.slice(0, 5).map((item, index) => {
//                 return <FoodMenuItem key={index} data={item} />;
//               })}
//             </div>
//             <div>{image && <img src={itemShow} alt="..." />}</div>
//           </div>
//         ) : (
//           <div className="ak-menu-list">
//             {foodMenu?.map((item, index) => {
//               return <FoodMenuItem key={index} data={item} />;
//             })}
//           </div>
//         )}

//         <div className="ak-height-20 ak-height-lg-20"></div>

//         <div className="text-md-center">
//           <ButtonCommon to="/menu">View more</ButtonCommon>
//         </div>
//       </div>
//     </section>
//   );
// }

import React, { useEffect, useState } from "react";
import SectionTitle from "../SectionTitle/SectionTitle";
import FoodMenuItem from "./FoodMenuItem";
import { ButtonCommon } from "../Button/Button";
import axios from "axios";

import itemShow from "/assets/img/itemShow/food-menu.png";

export default function FoodMenuHome({ styleTwo, image = true }) {

  const [foodMenu, setFoodMenu] = useState([]); // ✅ state

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/menu-items")
      .then(res => {
        console.log("API DATA:", res.data.results); // 👈 check here
        setFoodMenu(res.data.results);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <section>
      <div className="ak-height-150 ak-height-lg-60"></div>

      <div className="container">
        <SectionTitle
          title={"Appetizers"}
          subTitle={"Appetizers"}
          tyle={"center"}
        />

        <div className="ak-height-65 ak-height-lg-30"></div>

        {styleTwo === true ? (
          <div className="d-flex justify-content-between flex-wrap gap-5 gap-md-0">
            <div className="ak-menu-list style-2">
              {foodMenu.slice(0, 5).map((item, index) => (
                <FoodMenuItem
                  key={index}
                  data={{
                    title: item.title || item.name,
                    price: `$${item.price}`,
                    subTitle: item.title || item.name,
                    priceSubTitle: "From API",
                    image: `${item.image}`,
                  }}
                />
              ))}
            </div>

            <div>{image && <img src={itemShow} alt="..." />}</div>
          </div>
        ) : (
          <div className="ak-menu-list">
            {foodMenu.map((item, index) => (
              <FoodMenuItem
                key={index}
                data={{
                  title: item.title || item.name,
                  price: `$${item.price}`,
                  subTitle: item.title || item.name,
                  priceSubTitle: "From API",
                  image:`${item.image}`,
                }}
              />
            ))}
          </div>
        )}

        <div className="ak-height-20 ak-height-lg-20"></div>

        <div className="text-md-center">
          <ButtonCommon to="/menu">View more</ButtonCommon>
        </div>
      </div>
    </section>
  );
}