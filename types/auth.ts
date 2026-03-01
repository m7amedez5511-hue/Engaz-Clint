import { ReactElement } from "react";

// ==============================|| AUTH TYPES ||============================== //

export type GuardProps = {
  children: ReactElement | null;
};

export type UserProfile = {
  id?: number;
  uuid?: string;
  username?: string;
  email?: string;
  mobile?: string;
  role?: string;
  profilePic?: string | null;
  createdAt?: string;
  emailNotification?: boolean;
  aboutMe?: string;
  birthDate?: string | null;
  access_token?: {
    data: string;
    validFor: string;
  };
  refresh_token?: {
    data: string;
    validFor: string;
  };
};

export interface AuthProps {
  isLoggedIn: boolean;
  isInitialized?: boolean;
  user?: UserProfile | null;
  token?: string | null;
}

export interface AuthActionProps {
  type: string;
  payload?: AuthProps;
}

export interface InitialLoginContextProps {
  isLoggedIn: boolean;
  isInitialized?: boolean;
  user?: UserProfile | null | undefined;
}

export interface JWTDataProps {
  userId: string;
}

// Interfaces for API responses

export interface SignupResponse {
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

export interface VerifyOtpResponse {
  error: boolean;
  code: number;
  message: string;
}

export interface ResendOtpResponse {
  error: boolean;
  code: number;
  message: string;
}

export interface CompleteRegistrationResponse {
  error: boolean;
  code: number;
  message: string;
}
export interface ForgotPasswordResponse {
  error: boolean;
  code: number;
  message: string;
}

export type JWTContextType = {
  isLoggedIn: boolean;
  isInitialized?: boolean;
  user?: UserProfile | null | undefined;
  logout: () => void;
  login: (method: string, password: string) => Promise<void>;
  setUser: (user: UserProfile) => void;
  signUp: (
    firstname: string,
    lastname: string,
    email: string,
    mobile:string,
    password: string
  ) => Promise<SignupResponse>;
  verifyOtp: (id: number, otpCode: string) => Promise<VerifyOtpResponse>;
  resendOtp: (id: number) => Promise<ResendOtpResponse>;
  completeRegistration: (
    id: number,
    username: string,
    role: string,
    jobTitle: string
  ) => Promise<CompleteRegistrationResponse>;
  ForgotPassword: (
    email: string,
  ) => Promise<ForgotPasswordResponse>;
};
