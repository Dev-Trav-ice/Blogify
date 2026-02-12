import { Button } from "./ui/button";
import { FcGoogle } from "react-icons/fc";

export default function Google() {
  return (
    <Button className="bg-gray-300 hover:bg-gray-200 font-serif transition-all cursor-pointer text-black">
      <FcGoogle />
      Continue with Google
    </Button>
  );
}
