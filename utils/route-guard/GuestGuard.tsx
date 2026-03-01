"use client";

import { ReactElement, ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import useAuth from "@/hooks/useAuth";

// ==============================|| GUEST GUARD ||============================== //

const GuestGuard = ({
  children,
}: {
  children: ReactNode | null | ReactElement;
}) => {
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoggedIn) {
      router.push("/home");
    }
  }, [isLoggedIn, router]);

  return children;
};

export default GuestGuard;
