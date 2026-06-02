'use client';
import Button from "@/src/components/common/Button";
import { ArrowLeft, Eye, EyeOff, Mail } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLogin } from "@/src/hooks/auth.hooks";
import { useGetBranding } from "@/src/hooks/branding.hooks";
import { getImageUrl } from "@/src/lib/utils/getImageUrl";
import { toast } from "react-hot-toast";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { mutate: login, isPending } = useLogin();
  const router = useRouter();
  const { data } = useGetBranding();
  const navbarLogo = getImageUrl(data?.navbarLogo);
console.log('==>data',data)
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) setError("");
  };

  const handleLogin = () => {
    login(formData, {
      onSuccess: (data) => {
        if (!data?.success) {
          setError(
            data?.message ||
              `Something doesn't match. Please try again or click "Login help" for assistance.`
          );
          return;
        }
        const userRole = data?.data?.user?.role?.name || data?.user?.role;

        if (userRole !== "volunteer") {
          toast.error("Only volunteer can login here");
          return;
        }

        if (data?.data?.token) {
          localStorage.setItem("token", data?.data?.token);
        }

        if (data?.data?.user) {
          localStorage.setItem("user", JSON.stringify(data?.data?.user));
        }

        toast.success("Login successful");
        router.push("/volunteer");
      },
      onError: (err: any) => {
        const message =
          err?.response?.data?.message ||
          `Something doesn't match. Please try again or click "Login help" for assistance.`;

        setError(message);
        toast.error(message);
      },
    });
  };
 const bgImage =
    getImageUrl(data?.backgroundImage) ;
  return (
    <div
      className="relative flex flex-col pb-6 items-center justify-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: bgImage ? `url('${bgImage}')` : "url('/images/bg-login.svg')",
      }}
    >
      <div className="relative z-10 w-[570px] max-w-[95%] rounded-2xl border border-white/20 bg-black/60 my-10 p-6 text-white shadow-2xl">
        <div className="flex justify-center mb-4">
          <Image
            src={navbarLogo || "/images/initiativeLogo.png"}
            alt="Logo"
            width={109}
            height={70}
          />
        </div>

        <h2 className="text-2xl font-semibold text-center">Welcome back!</h2>
        <p className="text-base text-white/80 text-center mb-6">
          Please enter your username and password
        </p>

        <div className="mb-5">
          <label className="text-lg text-white/80">Username</label>
          <div className="relative ">
            <input
              name="email"
              type="text"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email or ID"
              className="w-full bg-transparent border-b border-white/60 focus:border-white outline-none py-2 pr-8 text-base placeholder:text-white/60"
            />
            <Mail
              size={18}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-white/70"
            />
          </div>
        </div>

        <div className="mb-2">
          <label className="text-lg text-white/80">Password</label>
          <div className="relative ">
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full bg-transparent border-b border-white/60 focus:border-white outline-none py-2 pr-8 text-base placeholder:text-white/60"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-white/70"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="text-right text-base mb-5">
          <a href="#" className="hover:underline text-white/80">
            Forget password?
          </a>
        </div>

        {error && (
          <div className="bg-[#BA4E4D] text-base text-center rounded-md p-1 mb-5">
            {error}
          </div>
        )}

        <div className="flex justify-center">
          <Button onClick={handleLogin} disabled={isPending}>
            {isPending ? "Logging in..." : "Login"}
          </Button>
        </div>

        <div className="text-center text-base mt-2">
          <a href={data?.loginUrl || ""} className="underline text-white/90">
            Login help
          </a>
        </div>

        <div className="text-xs text-white/60 text-center mt-2">
          🔒 Authorized access only. Activity is monitored.
          <br />
          <span className="text-sm">© 2026, VPeters Initiative</span>
        </div>
      </div>

      <button
        onClick={() => router.push("/")}
        className="flex items-center gap-2 px-6 py-2 rounded-lg border border-white/30 bg-black/40 text-white hover:bg-black/60 transition backdrop-blur-sm"
      >
        <ArrowLeft size={18} />
        Back to Home
      </button>
    </div>
  );
}