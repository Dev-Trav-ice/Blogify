import { Link } from "react-router";
import { BsBinocularsFill } from "react-icons/bs";

export default function Navbar() {
  return (
    <nav className="h-16">
      <div className="flex items-center h-full justify-between">
        <Link className="flex items-center gap-1" to={"/"}>
          <BsBinocularsFill size={25} />
          <h1 className="text-lg font-extrabold">Blogify</h1>
        </Link>

        <div className="flex items-center gap-4">
          <ul className="flex items-center gap-6 text-sm">
            <li>
              <Link to={"/"}>Homepage</Link>
            </li>
            <li>Features</li>
            <li>About Us</li>
            <li>Blog</li>
            <li>Contact Us</li>
          </ul>

          <Link
            className="px-4 py-2 bg-black rounded-lg text-white text-sm"
            to={"/signin"}
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
