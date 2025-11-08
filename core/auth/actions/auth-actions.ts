
import { productsApi } from "@/core/api/productsApi";
import { User } from "../interfaces/user";

export interface AuthResponse {
  id: string;
  email: string;
  fullName: string;
  isActive: boolean;
  roles: string[];
  token: string;
}

const returnUserToken = (
  data: AuthResponse
): {
  user: User;
  token: string;
} => {
  const { id, email, fullName, isActive, roles, token } = data;

  const user: User = {
    id,
    email,
    fullName,
    isActive,
    roles,
  };

  return { user, token };
};

export const authLogin = async (email: string, password: string) => {
  email = email.toLowerCase();

  try {
    const res = await productsApi.post<AuthResponse>("/auth/login", {
      email,
      password,
    });
    return returnUserToken(res.data);
  } catch (error: any) {
    console.log(error.message, "Login failed. Please check your credentials.");
    return null;
  }
};

export const authRegister = async (
  fullName: string,
  email: string,
  password: string
) => {
  email = email.toLocaleLowerCase();

  try {
    const res = await productsApi.post<AuthResponse>("/auth/register", {
      fullName,
      email,
      password,
    });
    return returnUserToken(res.data);
  } catch (error) {
    console.log(error);
  }
};

export const authCheckStatus = async () => {
  try {
    const { data } = await productsApi.get<AuthResponse>("/auth/check-status");
    return returnUserToken(data);
  } catch (error) {
    return null;
  }
};
