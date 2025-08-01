import httpStatus from "http-status";
import ApiError from "../../error/handleApiError.js";
import sysAdminModel from "../../model/sysAdminModel.js";
import bcrypt from 'bcrypt'
import { jwtHelpers } from "../../helper/jwt/jwtHelpers.js";

const sysAdminLogin=async(data)=>{
    console.log(data)
    const {sysAdminEmail,sysAdminPassword} = data;
    const  sysAdminExist = await sysAdminModel.findOne({
        where:{
            sysAdminEmail:sysAdminEmail
        }});
        if(!sysAdminExist){
            throw new ApiError(httpStatus.NOT_FOUND,"admin not exist");
        }
    const passwordExist =  await bcrypt.compare(sysAdminPassword, sysAdminExist.sysAdminPassword);;

    if(sysAdminExist && !passwordExist)
        throw new ApiError(httpStatus.UNAUTHORIZED,"password incorrect")

   const token =  jwtHelpers.createToken({
    sysAdminId:sysAdminExist.sysAdminId
   },"key123","1d")
return {
    admin: data,
    token
}
}
export default sysAdminLogin