import {
  getUserService,
  updateUserService,
  deleteUserService,
} from "./userService";
import {
  registerService,
  loginService,
  refreshService,
  logoutService,
} from "./authService";
import {
  createFeatureService,
  getFeaturesService,
  detailFeatureService,
  deleteFeatureService,
  updateFeatureService,
} from "./featureService";
import {
  createCategoryService,
  getCategoriesService,
  deleteCategoryService,
  getCategoryDetailService,
  updateCategoryService,
} from "./categoryService";
import {
  createSubCategoryService,
  getSubCategoriesService,
  deleteSubCategoryService,
  getSubCategoryDetailService,
  updateSubCategoryService,
} from "./subCategoryService";
import {
  createPlanService,
  getPlansService,
  deletePlanService,
  detailPlanService,
  updatePlanService,
} from "./planService";

import {
  createContactService,
  getContactsService,
  deleteContactService,
  detailContactService,
  updateContactService,
} from "./contactService";

import {
  getAuditLogsService,
  getAuditLogsByEntityService,
  getAuditLogDetailService
} from "./auditService";


// userService
export const userService = {
  getUserService: getUserService,
  updateUserService: updateUserService,
  deleteUserService: deleteUserService,
};
// authService
export const authService = {
  registerService: registerService,
  loginService: loginService,
  refreshService: refreshService,
  logoutService: logoutService,
};

// ================= CategoryService =================

export const CategoryService = {
  createCategoryService: createCategoryService,
  getCategoryDetailService: getCategoryDetailService,
  getCategoriesService: getCategoriesService,
  updateCategoryService: updateCategoryService,
  deleteCategoryService: deleteCategoryService,
};

// ================= SubCategoryService =================

export const SubCategoryService = {
  createSubCategoryService: createSubCategoryService,
  getSubCategoryDetailService: getSubCategoryDetailService,
  getSubCategoriesService: getSubCategoriesService,
  updateSubCategoryService: updateSubCategoryService,
  deleteSubCategoryService: deleteSubCategoryService,
};

// ================= FeatureService =================

export const FeatureService = {
  createFeatureService: createFeatureService,
  detailFeatureService: detailFeatureService,
  getFeaturesService: getFeaturesService,
  updateFeatureService: updateFeatureService,
  deleteFeatureService: deleteFeatureService,
};

// ================= PlanService =================

export const PlanService = {
  createPlanService: createPlanService,
  getPlansService: getPlansService,
  detailPlanService: detailPlanService,
  updatePlanService: updatePlanService,
  deletePlanService: deletePlanService,
};


// ================= CONTACT =================
export const ContactService = {
  createContactService,
  getContactsService,
  detailContactService,
  updateContactService,
  deleteContactService,
};


// ================= Audit Log =================

export const AuditService = {
  getAuditLogsService,
  getAuditLogsByEntityService,
  getAuditLogDetailService

}