import express from 'express';
import { sysAdminController } from '../controller/sysAdminController.js';

const sysAdminRouter = express.Router();

sysAdminRouter.post("/register", sysAdminController.createSysAdmin);
sysAdminRouter.get("/", sysAdminController.getSysAdmin);
sysAdminRouter.patch("/:id",sysAdminController.updateSysAdmin);
sysAdminRouter.delete("/:id",sysAdminController.deleteSysAdmin);
sysAdminRouter.post("/login",sysAdminController.LoginSysAdmin);

export default sysAdminRouter;
