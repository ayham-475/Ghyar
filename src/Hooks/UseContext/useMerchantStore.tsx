"use client"
import {  createContext ,useContext, useEffect, useState} from "react"
import type { User } from '../../features/auth/types/user';
import type { RegisterResponseStore } from '../../features/auth/types/auth';

 export interface MerchantStoreContextValue{

user:User,
store:RegisterResponseStore
    
}
const StoreDataContext=createContext<MerchantStoreContextValue>(null);
export const StoreProvider=({children})=>{


const [storeData,setstoreData]=useState()
const [userData,setuserData]=useState()

useEffect(()=>{
    const LoadDataStore=()=>{
    try{
        const saverUser=localStorage.getItem('current_user');
        const SaveStore=localStorage.getItem("current_store");
        if(saverUser && SaveStore){
            setstoreData(JSON.parse(saverUser));
            setuserData(JSON.parse(SaveStore));
        }

    }catch (error) {
        console.error("خطأ في قراءة البيانات من الlocalstorage:", error);
        localStorage.clear(); // تنظيف في حال وجود بيانات معطوبة
      }
    }  
LoadDataStore();
},[])
const value={
     storeData,
     userData
}

return(
    <StoreDataContext.Provider value={value}>
      {children}
    </StoreDataContext.Provider>
)
}

