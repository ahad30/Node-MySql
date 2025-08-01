import httpStatus from "http-status";
import sysAdminSchema from "../middleware/sysAdminValidate.js";
import { sysAdminService } from "../service/sysAdminService.js";
import catchAsync from "../shared/catchAsync.js"
import sendResponse from "../shared/sendResponse.js";
import ApiError from "../error/handleApiError.js";
import sysAdminLogin from "../service/authenticationService/sysAdminLogin.js";

const createSysAdmin = catchAsync(async (req, res) => {
   
    const { error } = sysAdminSchema.validate(req.body);
  
    
    if (error) {
        throw new ApiError(httpStatus.BAD_REQUEST,error.details[0].message)
        
    }


    const data = await sysAdminService.createSysAdmin(req.body);

    return sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: 'Admin created successfully',
        data: data
    });
});

const getSysAdmin = catchAsync(async (req, res) => {
  const data = await sysAdminService.getSysAdmin(); 

  return sendResponse(res, {
    statusCode: httpStatus.OK, // 🔁 Prefer 200 (OK) for GET requests
    success: true,
    message: 'Retrieved data successfully',
    data: data
  });
});


const updateSysAdmin = catchAsync(async (req, res) => {
    const { id } = req.params;
    const data = await sysAdminService.updateSysAdmin(req.body, id);

    if (data[0] === 1) { // Sequelize update returns [affectedCount]
        const updatedUser = await sysAdminService.getSingleSysAdmin(id);
        sendResponse(res, {
            statusCode: httpStatus.OK,
            success: true,
            message: 'Updated successfully',
            data: updatedUser
        });
    } else {
        sendResponse(res, {
            statusCode: httpStatus.NOT_FOUND,
            success: false,
            message: 'Sys admin not found',
            data: null
        });
    }
});


const deleteSysAdmin =catchAsync(async (req, res, next)=>{
    const { id } = req.params;
  const data = await sysAdminService.deleteSysAdmin(id);

  if (data) {
    sendResponse(res, {
        statusCode: httpStatus.NOT_FOUND, 
        success: false,
        message: 'delete successfully',
        data: null
      });
  } else {
    sendResponse(res, {
      statusCode: httpStatus.NOT_FOUND, 
      success: false,
      message: 'User not found',
      data: null
    });
  }
});

const LoginSysAdmin = catchAsync(async(req,res)=>{
  const data = await sysAdminLogin(req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'admin logged in successfully !',
    data: data,
  });
})
export const sysAdminController={
    createSysAdmin,
    getSysAdmin,
    updateSysAdmin,
    deleteSysAdmin,
    LoginSysAdmin
    
}
