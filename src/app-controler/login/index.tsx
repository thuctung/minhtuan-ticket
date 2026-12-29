"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { ACC_STATUS, ROLES } from "@/commons/constant";
import { ProfileStoteType, useProfileStore } from "@/stores/useProfileStore";
import ForgotPassword from "@/components/site/ForgotPassword";
import { sv_Login } from "./api";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeftIcon, Loader2Icon } from "lucide-react";
import EyeIcon from "@/components/ui/eye-icon";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [openForgotPass, setOpenForgotpass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setErrorMessage }: any = useProfileStore.getState();

  const { errorMessage, isLogin }: ProfileStoteType = useProfileStore((state: any) => state);

  const signIn = async (e?: React.FormEvent<HTMLFormElement>) => {
    e?.preventDefault();
    if (isLogin) return;
    setLoading(true);
    const user: any = await sv_Login({
      email,
      password,
    });
    if (user) {
      if (user.role === ROLES.ADMIN) {
        router.push("/admin/affiliates");
      } else if (user.role === ROLES.AFFILIATE) {
        router.push("/affiliate/get-ticket");
      }
    } else {
      setLoading(false);
    }
  };

  const closeDialog = (value: boolean) => {
    setOpenForgotpass(value);
  };
  useEffect(() => {
    setErrorMessage("");
  }, [email, password]);

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-[#fafafa] px-4 py-10 text-neutral-900 antialiased [background-image:radial-gradient(#d4d4d4_1px,transparent_1px)] [background-size:20px_20px]">
      {/* Card */}
      <section className="w-full max-w-[380px] rounded-2xl border border-neutral-200 bg-white px-6 pb-6 pt-7 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col items-center text-center my-4">
          <Image
            src="/logo1.png"
            alt="Minh Tuan Travel"
            width={48}
            height={48}
            className="object-contain mix-blend-multiply"
            sizes="(max-width: 768px) 100vw, 33vw"
            priority
          />
          <h1 className="mt-4 text-[17px] font-semibold tracking-tight">Chào mừng trở lại</h1>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={signIn}>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-[11px] font-semibold">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 w-full rounded-lg border border-neutral-200 bg-white px-3 text-xs placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="password" className="text-[11px] font-semibold">
                Mật khẩu
              </label>
              {/* <p
                className="text-[11px] font-semibold underline underline-offset-2 hover:text-neutral-600  cursor-pointer"
                onClick={() => setOpenForgotpass(true)}
              >
                Quên mật khẩu?
              </p> */}
            </div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-10 w-full rounded-lg border border-neutral-200 bg-white pl-3 pr-10 text-xs focus:border-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-neutral-500 hover:text-neutral-900"
              >
                <EyeIcon off={showPassword} className="h-4 w-4" />
              </button>
            </div>
          </div>
          {errorMessage ? <p className="text-sm text-destructive  mt-4">{errorMessage}</p> : null}
          <button
            disabled={isLogin || loading}
            type="submit"
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#6cae69] to-[#559652] text-sm font-semibold text-white shadow-[0_4px_12px_-2px_rgba(97,160,94,0.5)] transition-all hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#61a05e]/30 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2Icon size={16} className="animate-spin" />
                Đang đăng nhập...
              </>
            ) : (
              "Đăng nhập"
            )}
          </button>
        </form>
        <Link href="/">
          <div className="mt-4 flex items-center gap-1.5 text-xs font-medium underline underline-offset-2 hover:text-neutral-600">
            <ArrowLeftIcon size={14} /> Trang chủ
          </div>
        </Link>
      </section>

      {/* Footer */}
      <p className="mt-5 text-xs text-neutral-600">
        Chưa có tài khoản?{" "}
        <Link
          href="/dai-ly"
          className="font-semibold  underline-offset-2 text-[#61a05e] hover:underline "
        >
          Đăng kí đại lý
        </Link>
      </p>

      {openForgotPass && <ForgotPassword openForgotPass={openForgotPass} setOpen={closeDialog} />}
    </main>
  );
}
