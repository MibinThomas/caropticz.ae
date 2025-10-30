"use client";
import { usePathname } from "next/navigation";
import Header from "@/src/components/header/Header";
import Footer from "@/src/components/footer/page";
import { ToastContainer } from "react-toastify";
import Call from "@/src/components/cta/Call";
import Chat from "@/src/components/cta/Chat";
import { useDispatch } from "react-redux";
import { hydrateAuth } from "@/src/store/slices/authSlice";
import { useEffect } from "react";

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();
  const hideLayout = pathname === "/auth";
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(hydrateAuth());
  }, [dispatch]);
  return (
    <>
      {!hideLayout && <Header />}
      <main className="overflow-x-hidden relative min-h-screen">
        <ToastContainer position="top-right" autoClose={3000} theme="dark" />
        <div
          className={`fixed bottom-[90px] right-[50px] z-[9998] flex flex-col justify-center items-center gap-2 ${
            pathname == "/auth" ? "hidden" : ""
          }`}
        >
          <Call />
          <Chat />
        </div>
        {children}
      </main>
      {!hideLayout && <Footer />}
    </>
  );
}
