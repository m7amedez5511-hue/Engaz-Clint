"use client";

import { ReactElement, ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import useAuth from "@/hooks/useAuth";

// ==============================|| GUEST GUARD ||============================== //

const AuthGuard = ({
  children,
}: {
  children: ReactNode | null | ReactElement;
}) => {
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/auth/login");
    }
  }, [isLoggedIn, router]);

  return children;
};

export default AuthGuard;
