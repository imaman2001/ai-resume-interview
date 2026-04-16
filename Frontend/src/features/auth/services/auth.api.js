import axios from "axios"

// we have 4 api's on backend 
// requesting on backend using axios


// repeatitive code
const api = axios.create({
    baseURL: "http://localhost:3000",   // 3000  is our backend route URL
    withCredentials: true           // axios not provide us to set cookie bydefault that's why we using credentials
})


/* Register code to build connection with backend*/
export async function register({ username, email, password}){

    // if any errors occurs sometimes like internet issue and all that's why using here try catch
    try{
        const response = await api.post("/api/auth/register", {
            username, email, password
        })

        return response.data

    } catch(err) {

        console.log(err)

    }
}


/* login code to build connection with backend*/
export async function login({email, password}){

    try{

        const response = await api.post("/api/auth/login", {
            email, password
        })

        return response.data

    } catch (err) {
        console.log(err)
    }
}


/* logout code to build connection with backend*/
export async function logout(){
    try{

        const response = await api.get("/api/auth/logout")

        return response.data

    } catch(err) {

        console.log(err)

    }
}


/* get-me code to build connection with backend*/
export async function getMe(){

    try{

        const response = await api.get("/api/auth/get-me")

        return response.data

    } catch (err) {

        console.log(err)

    }
}

