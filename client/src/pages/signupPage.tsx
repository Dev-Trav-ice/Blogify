import Google from "@/components/google";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { signInFailure, signInStart, signInSuccess } from "../redux/auth-slice";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/redux/store";
import { LuLoaderCircle } from "react-icons/lu";
import toast from "react-hot-toast";

export default function Signup() {
  const dispatch = useDispatch();
  const { loading } = useSelector((state: RootState) => state.user);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    dispatch(signInStart());

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/users/auth/signup`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            email,
            username,
            password,
            confirmPassword: passwordConfirm,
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
        navigate("/verify-otp");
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
          <h1 className="text-2xl text-center font-bold font-serif">
            Welcome to Blogify
          </h1>
          <p className="text-sm mt-3 text-center font-serif">
            create an account to continue
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 md:w-75 xl:w-87"
        >
          <Input
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email"
          />
          <Input
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Username"
          />
          <Input
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
          />
          <Input
            onChange={(event) => setPasswordConfirm(event.target.value)}
            placeholder="Confirm password"
          />
          <Button className="cursor-pointer">
            {loading ? (
              <LuLoaderCircle
                color="white"
                size={20}
                className="animate-spin"
              />
            ) : (
              "Sign up"
            )}
          </Button>
          <p className="text-sm text-center">
            Already have an account?{" "}
            <Link className="underline" to={"/signin"}>
              Sign in
            </Link>
          </p>
          <hr className="text-gray-600" />
          <Google />
        </form>
      </div>
    </main>
  );
}
