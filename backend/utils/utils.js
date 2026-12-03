const fs= require("fs")

const findAllData=(url)=>{
    try {
        return JSON.parse(fs.readFileSync(url,"utf8"))
    } catch (error) {
        console.log(error);
    }
}
const insertData=(url,data)=>{
    try {
        const allusers=findAllData(url)
        allusers.push(data)
        fs.writeFileSync(url,JSON.stringify(allusers,null,2))
        return true;
    } catch (error) {
    console.log(error);
    return false
    }
}


const findByEmail=(email)=>{
    const allusers=findAllData("./db/users.json")
    const currentUser=allusers.find((user)=>user.email===email)
    if(!currentUser) return null;
    return currentUser;
}

const findByID=(id)=>{
    const allusers=findAllData("./db/users.json")
    const currentUser=allusers.find((user)=>user.id===id)
    if(!currentUser) return null;
    return currentUser;
}
module.exports={findAllData,insertData,findByEmail,findByID}

