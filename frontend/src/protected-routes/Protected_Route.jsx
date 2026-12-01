import React from 'react'
import axios from "axios"
import { data, Navigate } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'

const Protected_Route = ({children}) => {

    let token=JSON.parse(localStorage.getItem("JWT_TOKEN"))
    const [permission,setPermission]=useState(false)

    const verifyToken=async () => {
        try {
            const {data}=await axios.get("http://localhost:8090/v1/verify",{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            })
            console.log(data);
            setPermission(data.status)
        } catch (error) {
            setPermission(data.status)
        }
    }

    useEffect(()=>{
        verifyToken()
    },[permission])

   return permission ? children : <Navigate to={"/"}/>
}

export default Protected_Route


