"use client";

import { FC } from "react";
import { tailwindColors } from "@/tailwind.config";
import { colord } from "colord";
const getTextColor = (background: string): string => {
  return colord(background).isDark() ? "#dddddd" : "#333333";
};
export const Colors: FC = () => {
  return (
    <div lang="en" className="flex flex-wrap justify-center">
      {Object.entries(tailwindColors).map(([name, color]) => (
        <ColorBox key={name} name={name} color={color} />
      ))}
    </div>
  );
};

const ColorBox: FC<{ name: string; color: string }> = ({ name, color }) => {
  return (
    <div
      className="w-96 h-60 flex flex-col justify-center items-center"
      style={{ background: color, color: getTextColor(color) }}
    >
      <span>{name}</span>
      <span>{color}</span>
    </div>
  );
};
