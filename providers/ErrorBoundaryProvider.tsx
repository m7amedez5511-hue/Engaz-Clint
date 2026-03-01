"use client";

import React, { ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { ErrorBoundary, FallbackProps } from "react-error-boundary";
import Link from "next/link";

interface ErrorBoundaryProviderProps {
  children: ReactNode;
}

const ErrorFallback = ({ resetErrorBoundary }: FallbackProps) => {
  return (
    <div className="max-w-xl w-full text-center rounded-lg absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] p-2">
      <div
        className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4"
        role="alert"
      >
        <strong className="font-bold text-2xl">حدث خطأ ما</strong>
        <span className="block sm:inline text-lg mt-2">
          {" "}
          نعتذر عن الإزعاج. الرجاء تجربة الخيارات التالية.
        </span>
        <div className="mt-6">
          <button
            onClick={resetErrorBoundary}
            className="bg-primary text-white py-3 px-6 rounded mb-4 text-lg w-full"
          >
            إعادة المحاولة
          </button>
          <p className="mb-4 text-lg">
            إذا استمرت المشكلة، يرجى الاتصال بفريق الدعم الخاص بنا.
          </p>
          <p className="text-gray-600 text-lg">
            يمكنك أيضا العودة إلى{" "}
            <Link href="/home" className="text-primary underline">
              الصفحة الرئيسية
            </Link>{" "}
            أو تصفح أقسام أخرى من موقعنا.
          </p>
        </div>
      </div>
    </div>
  );
};

const ErrorBoundaryProvider: React.FC<ErrorBoundaryProviderProps> = ({
  children,
}) => {
  const queryClient = useQueryClient();

  const handleReset = () => {
    queryClient.resetQueries();
  };

  return (
    <ErrorBoundary FallbackComponent={ErrorFallback} onReset={handleReset}>
      {children}
    </ErrorBoundary>
  );
};

export default ErrorBoundaryProvider;
