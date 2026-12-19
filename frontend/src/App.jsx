import axios from "axios"
import { useEffect } from "react"
const App = () => {
  useEffect(()=>{
    console.log("chalajiojioj")
    axios.get(import.meta.env.VITE_BACKEND_URL+"api/user/me",{withCredentials:true})
    .then((data)=>{
      console.log(data.data.msg)
    })
    .catch((error)=>{
      console.log(error)
    })

  },[])
  return (
    <div>App</div>
  )
}

export default App