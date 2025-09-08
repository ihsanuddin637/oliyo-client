import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import WomenCard from "../WomenCard/WomenCard";

const Women = () => {
  const [womenCollection, setWomenCollection] = useState([]);
  const { mainCategory } = useParams();

  useEffect(() => {
    if (!mainCategory) return;

    axios
      .get(`http://localhost:3000/${mainCategory}`)
      .then((response) => {
        setWomenCollection(response.data || []);
      })
      .catch((error) => {
        console.error("Error fetching product data:", error);
        setWomenCollection([]);
      });
  }, [mainCategory]);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 capitalize">{mainCategory}</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {womenCollection.length > 0 ? (
          womenCollection.map((collection) => (
            <WomenCard collection={collection} key={collection._id}></WomenCard>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
};

export default Women;
