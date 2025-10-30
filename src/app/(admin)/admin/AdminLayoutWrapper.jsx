"use client";
import Sidebar from "@/src/components/admin/sidebar/Sidebar";
import { hydrateAuth } from "@/src/store/slices/authSlice";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";

export default function AdminLayoutWrapper({ children }) {
  const { isAuthenticated, role, user, token } = useSelector(
    (state) => state.auth
  );
  const router = useRouter();

  const dispatch = useDispatch();
  // const router = useRouter();
  useEffect(() => {
    dispatch(hydrateAuth());
  }, [dispatch]);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth");
    }else{
      router.push("/admin/dashboard")
    }
  }, [isAuthenticated, router]);

  // Role-based protection
  useEffect(() => {
    if (!token) {
      router.replace("/auth");
    } else if (isAuthenticated && role !== "admin") {
      router.replace("/");
    }
  }, [user, token, router]);

  // prevent flicker until auth check is ready
  if (!token || !user) {
    return null; // or a loader/spinner
  }
  return (
    <div className="md:flex md:h-[100vh] overflow-hidden">
      <aside className="w-full md:w-[300px] shrink-0">
        <Sidebar />
      </aside>
      <main className="container overflow-y-auto flex-1 ">
        <ToastContainer position="top-right" autoClose={3000} theme="dark" />
        {children}
      </main>
    </div>
  );
}
