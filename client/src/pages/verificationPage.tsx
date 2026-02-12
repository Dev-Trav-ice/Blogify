import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { signInFailure, signInStart, signInSuccess } from "@/redux/auth-slice";
import type { RootState } from "@/redux/store";
import { useState } from "react";
import toast from "react-hot-toast";
import { LuLoaderCircle } from "react-icons/lu";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";

export default function VerificationPage() {
  const { currentUser, loading } = useSelector(
    (state: RootState) => state.user,
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    dispatch(signInStart());
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/users/auth/verify-otp`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            email: currentUser?.email,
            otp,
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
    <div className="container flex flex-col h-screen items-center justify-center">
      <div className="flex flex-col gap-4">
        <div>
          <h1 className="text-center text-2xl md:text-3xl font-bold">
            OTP Verification
          </h1>
          <p className="my-3 text-sm">
            We've sent a code to your email{" "}
            <span className="font-bold">{currentUser?.email}</span>
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 items-center justify-center"
        >
          <InputOTP
            maxLength={6}
            value={otp}
            onChange={(value) => setOtp(value ?? "")}
          >
            <InputOTPGroup className="font-bold">
              <InputOTPSlot className="text-xl md:text-2xl" index={0} />
              <InputOTPSlot className="text-xl md:text-2xl" index={1} />
              <InputOTPSlot className=" text-xl md:text-2xl" index={2} />
              <InputOTPSlot className="text-xl md:text-2xl" index={3} />
              <InputOTPSlot className="text-xl md:text-2xl" index={4} />
              <InputOTPSlot className="text-xl md:text-2xl" index={5} />
            </InputOTPGroup>
          </InputOTP>
          <Button type="submit" className="cursor-pointer w-full">
            {loading ? (
              <LuLoaderCircle
                color="white"
                size={20}
                className="animate-spin"
              />
            ) : (
              "Verify"
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
