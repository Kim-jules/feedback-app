/** biome-ignore-all assist/source/organizeImports: <explanation> */
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { IconButton, InputAdornment } from "@mui/material";
import { HiEye, HiEyeOff, HiArrowRight } from "react-icons/hi";
import FormWrapper from "../FormWrapper";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

const SignupPage = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { register, loading, error, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    register(username, email, password);
    router.push('/')

    // console.log("Username:", username, "Email:", email, "Password:", password);
  };

  return (
    <div className="w-screen h-screen flex text-sm flex-col md:flex-row bg-white">
      {/* Left Side - Image */}
      <div className="w-full md:w-1/2 h-1/2 md:h-full flex items-center justify-center bg-gray-50 relative">
        <Image
          src="/images/6.png"
          alt="Signup Illustration"
          width={600}
          height={600}
          className="object-contain hidden md:block md:max-h-[90%] px-4"
          priority
        />
      </div>

      {/* Right Side - Signup Form */}
      <div className="w-full md:w-1/2 h-1/2 md:h-full flex flex-col justify-center items-center p-6 md:p-10">
        <FormWrapper
          title="Sign Up"
          onSubmit={handleSubmit}
          submitLabel={loading ? "Creating Accoung ..." : "Create Account"}
          submitIcon={<HiArrowRight />}
          fields={[
            {
              label: "Username",
              type: "text",
              value: username,
              onChange: (e) => setUsername(e.target.value),
              required: true,
            },
            {
              label: "Email Address",
              type: "email",
              value: email,
              onChange: (e) => setEmail(e.target.value),
              required: true,
            },
            {
              label: "Password",
              type: showPassword ? "text" : "password",
              value: password,
              onChange: (e) => setPassword(e.target.value),
              required: true,
              InputProps: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <HiEyeOff /> : <HiEye />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            },
            {
              label: "Confirm Password",
              type: showConfirmPassword ? "text" : "password",
              value: confirmPassword,
              onChange: (e) => setConfirmPassword(e.target.value),
              required: true,
              InputProps: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      edge="end"
                    >
                      {showConfirmPassword ? <HiEyeOff /> : <HiEye />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            },
          ]}
          oauthOptions={["google", "apple"]}
          extraLinks={[
            {
              href: "/auth/login",
              label: "Already have an account? Log In",
            },
          ]}
        />

        {error && <p className="text-red-500 mt-3">{error}</p>}
      </div>
    </div>
  );
};

export default SignupPage;
