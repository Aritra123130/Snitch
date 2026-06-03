import axios from "axios";


const apiInstance = axios.create({
    baseURL:'/api/auth',
    withCredentials:true
    
})


export async function register({ email, contactNumber, password, fullName, isSeller }) {
  try {
    const response = await apiInstance.post('/register', {
      email,
      contact: contactNumber, // Backend ko 'contact' chahiye
      password,
      fullname: fullName,     // Backend ko 'fullname' (all lowercase) chahiye
      isSeller                // Backend ko 'isSeller' (S capital) chahiye
    });
    return response.data;
  } catch (error) {
   console.log("API ERROR:", error.response?.data || error.message);
    throw error;
  }
}

export async function login({ email, password }) {  
  const response = await apiInstance.post('/login', {
    email,
    password
  });
  return response.data;
}


export async function getMe(){
  
   const response  = await apiInstance.get('/me');
   return response.data;
}