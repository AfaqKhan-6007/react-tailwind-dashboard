import React from "react";
import type { CardData } from "../types";

const Card: React.FC<CardData> = ({ title, value }) => {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-xl p-4">
      <h3 className="text-sm text-gray-500 dark:text-gray-300">{title}</h3>
      <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">{value}</p>
    </div>
  );
};

export default Card;
