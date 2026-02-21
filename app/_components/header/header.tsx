import Image from "next/image";
import { FC } from "react";
import { TopNavigation } from "./top-navigation";

export const Header: FC = () => {
  return (
    <header className="border-b dark:border-base-content/10 ">
      <div className="container flex items-center justify-between">
        <Image src="/image/logo.svg" width={100} height={36} alt="class" />
        <span>
          <TopNavigation />
        </span>
        <span className="mr-auto">authentication</span>
      </div>
    </header>
  );
};
