import axios from 'axios'

const axiosClint = axios.create({
  baseURL:'http://localhost:3000',
  withCredentials:true,
  headers:{
    "Content-Type":'application/json'
  }
})

export default axiosClint