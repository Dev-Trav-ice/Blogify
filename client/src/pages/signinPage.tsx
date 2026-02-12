import Google from "@/components/google";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signInFailure, signInStart, signInSuccess } from "@/redux/auth-slice";
import type { RootState } from "@/redux/store";
import { useState } from "react";
import toast from "react-hot-toast";
import { LuLoaderCircle } from "react-icons/lu";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const { loading } = useSelector((state: RootState) => state.user);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    dispatch(signInStart());

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/users/auth/signin`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            email,
            password,
          }),
        },
      );

      const data = await res.json();

      if (data.status === "fail") {
        toast.error(data.message);
        dispatch(signInFailure());
      } else {
        dispatch(signInSuccess(data.user));
        toast.success(data.message);
        navigate("/");
      }
    } catch (error) {
      dispatch(signInFailure());
      console.log(error);
    }
  };

  return (
    <main>
      <div className="flex flex-col h-screen items-center justify-center">
        <div className="py-4">
          <h1 className="text-2xl font-bold font-serif">Welcome back</h1>
          <p className="text-sm mt-3 font-serif">
            Login your account to continue
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 md:w-75 xl:w-87"
        >
          <Input
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
          <Input
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Username"
          />
          <Button className="cursor-pointer">
            {loading ? (
              <LuLoaderCircle
                color="white"
                size={20}
                className="animate-spin"
              />
            ) : (
              "Sign in"
            )}
          </Button>
          <p className="text-sm text-center">
            Dont have an account?{" "}
            <Link className="underline" to={"/signup"}>
              Sign up
            </Link>
          </p>
          <hr className="text-gray-600" />
          <Google />
        </form>
      </div>
    </main>
  );
}
