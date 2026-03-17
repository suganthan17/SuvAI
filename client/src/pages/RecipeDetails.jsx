import React from "react";
import { useParams } from "react-router-dom";

const RecipeDetails = () => {

  const { id } = useParams();

  return (
    <div className="min-h-screen flex items-center justify-center">

      <h1 className="text-2xl font-bold">
        Recipe Details: {id}
      </h1>

    </div>
  );
};

export default RecipeDetails;