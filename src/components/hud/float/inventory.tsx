import { Rnd } from "react-rnd";

export function Inventory() {
  return (
    <Rnd 
        className="flex items-center justify-center border border-[#ddd] bg-[rgb(27,43,40)] text-white"
        default={{ x: 0, y: 0, width: 320, height: 200 }}
    >
        Inventory innit
    </Rnd>
  );
}   