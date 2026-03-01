import React, { createContext, useEffect, useReducer } from "react";

// third-party
import { jwtDecode } from "jwt-decode";

// reducer - state management
import { LOGIN, LOGOUT, SET_USER } from "@/contexts/auth-reducer/actions";
import authReducer from "@/contexts/auth-reducer/auth";

// project import
import axios from "@/utils/lib/axios";
import { AuthProps, JWTContextType } from "@/types/auth";
import Loading from "@/app/loading";
import { KeyedObject } from "@/types/root";
import toast from "react-hot-toast";

// constant
const initialState: AuthProps = {
  isLoggedIn: false,
  isInitialized: false,
  user: null,
};

const verifyToken: (st: string) => boolean = (serviceToken) => {
  if (!serviceToken) {
    return false;
  }
  const decoded: KeyedObject = jwtDecode(serviceToken);

  return decoded.exp > Date.now() / 1000;
};

const setSession = (
  accessToken?: string | null,
  refreshToken?: string | null
) => {
  if (accessToken) {
    localStorage.setItem("token", accessToken);
    axios.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
  } else {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    delete axios.defaults.headers.common.Authorization;
  }
};

// ==============================|| JWT CONTEXT & PROVIDER ||============================== //

const JWTContext = createContext<JWTContextType | null>(null);

export const JWTProvider = ({ children }: { children: React.ReactElement }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const initialize = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token && verifyToken(token)) {
          const user = JSON.parse(localStorage.getItem("user") as string);
          dispatch({
            type: LOGIN,
            payload: {
              isLoggedIn: true,
              user,
            },
          });
        } else {
          setSession(null);
          dispatch({ type: LOGOUT });
        }
      } catch (error) {
        console.error("Initialization error:", error);
        dispatch({ type: LOGOUT });
      }
    };

    initialize();
  }, []);

  const login = async (method: string, password: string) => {
    try {
      const response = await axios.post("user/auth/signin", {
        method,
        password,
      });
      const user = response?.data?.data;
      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
        setSession(user?.access_token?.data, user?.refresh_token?.data);
        dispatch({
          type: LOGIN,
          payload: {
            isLoggedIn: true,
            user,
          },
        });
      }
    } catch (error : any) {
      console.error(error );
      toast.error(error?.message);
      // toast.error("خطأ فى تسجيل الدخول");
      throw error;
    }
  };

  const logout = () => {
    setSession(null);
    dispatch({ type: LOGOUT });
  };

  const setUser = (user: any) => {
    localStorage.setItem("user", JSON.stringify(user));
    dispatch({
      type: SET_USER,
      payload: {
        ...state,
        user,
      },
    });
  };

  // ========== Registration Functions ========== //

  interface SignupResponse {
    error: boolean;
    code: number;
    message: string;
    data: {
      id: number;
      uuid: string;
      email: string;
      createdAt: string;
    };
  }

  const signUp = async (
    firstname: string,
    lastname: string,
    email: string,
    mobile: string,
    password: string
  ): Promise<SignupResponse> => {
    try {
      const response = await axios.post<SignupResponse>("/user/auth/sign-up", {
        firstname,
        lastname,
        email,
        mobile,
        password,
      });
      return response.data;
    } catch (error :any) {
      console.error("Sign-up error:", error);
      toast.error(error?.message);
      throw error;
    }
  };

  interface VerifyOtpResponse {
    error: boolean;
    code: number;
    message: string;
  }

  const verifyOtp = async (id: number, otpCode: string): Promise<VerifyOtpResponse> => {
    try {
      const response = await axios.post<VerifyOtpResponse>("/user/auth/verifay-signup", {
        id,
        otpCode,
      });
      console.log(response);
      return response.data;
    } catch (error) {
      console.error("Verify OTP error:", error);
      throw error;
    }
  };

  interface ResendOtpResponse {
    error: boolean;
    code: number;
    message: string;
  }

  const resendOtp = async (id: number): Promise<ResendOtpResponse> => {
    try {
      const response = await axios.post<ResendOtpResponse>("/user/auth/resend-otp", {
        id,
      });
      return response.data;
    } catch (error) {
      console.error("Resend OTP error:", error);
      throw error;
    }
  };

  interface CompleteRegistrationResponse {
    error: boolean;
    code: number;
    message: string;
  }

  const completeRegistration = async (
    id: number,
    username: string,
    role: string,
    jobTitle: string
  ): Promise<CompleteRegistrationResponse> => {
    try {
      const response = await axios.post<CompleteRegistrationResponse>(`/user/auth/sign-up/${id}`, {
        username,
        role,
        jobTitle
      });
      return response.data;
    } catch (error) {
      console.error("Complete registration error:", error);
      throw error;
    }
  };
  // Forgot Password
  interface ForgotPasswordResponse {
    error: boolean;
    code: number;
    message: string;
  }

  const ForgotPassword = async (
    email: string,
  ): Promise<ForgotPasswordResponse> => {
    try {
      const response = await axios.post<ForgotPasswordResponse>(`/user/auth/reset-password`, {
        email,
      });
      return response.data;
    } catch (error) {
      console.error("Forgot Password error:", error);
      throw error;
    }
  };

  if (state.isInitialized !== undefined && !state.isInitialized) {
    return <Loading />;
  }

  return (
    <JWTContext.Provider
      value={{
        ...state,
        login,
        logout,
        setUser,
        signUp,
        verifyOtp,
        resendOtp,
        completeRegistration,
        ForgotPassword
      }}
    >
      {children}
    </JWTContext.Provider>
  );
};

export default JWTContext;
