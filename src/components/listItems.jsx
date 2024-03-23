
import { IoMdArrowDropright } from "react-icons/io";

export default function ListItems({text}) {
  return (
      <li className="flex">
        <span>
          <IoMdArrowDropright size={35} className="text-[#1880de]" />{" "}
        </span>
        <span className="py-1">{text}</span>
      </li>
  );
}
