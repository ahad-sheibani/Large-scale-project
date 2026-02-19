import { ReactNode } from "react";

const StudentLayout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <aside className="bg-gray-300 w-80 flex items-center justify-center"></aside>
      <main>{children}</main>
    </>
  );
};

export default StudentLayout;
