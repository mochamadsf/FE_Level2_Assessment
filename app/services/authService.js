import api from "app/utils/api";
import Cookies from "js-cookie";

export async function login(email, password) {
  // console.log(email, password);
  try {
    const {data} = await api.post('/auth/login', {email, password});

    Cookies.set('access_token', data.access_token, {expires: 1 }); 
    Cookies.set('refresh_token', data.refres_token, {expires: 7});

    return data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
}

export function logout(){
  Cookies.remove('access_token');
  Cookies.remove('refresh_token');
}

export async function getProfile(){
  try {
    const token = Cookies.get("access_token");
    if (!token) throw new Error("Token not found");

    const { data } = await api.get("/auth/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
// alert(token);
    return data;
  } catch (error) {
    error.message;
  }
}