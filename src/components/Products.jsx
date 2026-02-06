import React, { useState } from "react";
import Product from "./Product";
import { motion } from "framer-motion";

const Products = () => {
  const products = [
    {
      title: "Arqitel",
      description:
        "With a continuous 3D animation, we showcase Arqitel approach and show how migration data translates into real estate.",
      live: true,
      case: false,
    },
    {
      title: "TTR",
      description:
        "We've created an interactive site using generative AI to allow users to engage with our thinking about Ai, industry trends and design.",
      live: true,
      case: false,
    },
    {
      title: "YIR 2022",
      description:
        "Our second year was filled with great events, exciting projects, awards and amazing people - so we made another showcase to celebrate.",
      live: true,
      case: true,
    },
    {
      title: "Yahoo!",
      description:
        "We enhanced the New York Fashion Week, by creating a fully digital AR fashion experience for Yahoo and Maisie Wilen.",
      live: true,
      case: true,
    },
  ];

  const videos = [
    "/videos/arqitel.webm",
    "/videos/ttr.webm",
    "/videos/yir.webm",
    "/videos/yahoo.webm",
  ];

  const [active, setActive] = useState(0);

  return (
    <div className="relative mt-32">
      {products.map((val, index) => (
        <Product
          key={index}
          val={val}
          index={index}
          setActive={setActive}
        />
      ))}

      
      <div className="pointer-events-none absolute top-0 left-[44%] -translate-x-1/2">
        <motion.div
          animate={{ y: active * 23 + "rem" }}
          transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.6 }}
          className="w-[32rem] h-[21rem] rounded-2xl overflow-hidden bg-black"
        >
          <video
            key={active}
            autoPlay
            muted
            loop
            className="w-full h-full object-cover"
          >
            <source src={videos[active]} type="video/webm" />
          </video>
        </motion.div>
      </div>
    </div>
  );
};

export default Products;
