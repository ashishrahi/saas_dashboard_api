import {registerController, loginController, refreshTokenController, logoutController} from './authController'
import {getUserController, updateUserController, deleteUserController} from './userController'
import {createFeaturesController, getFeaturesController, deleteFeaturesController, detailsFeaturesController,updateFeaturesController} from './featuresController'
import {createCategoryController, getCategoriesController, getCategoryDetailsController, updateCategoryController, deleteCategoryController} from './categoryController'
import {createPlanController, getPlansController, detailsPlanController, updatePlanController, deletePlanController} from './planController'
import {createContactController, updateContactController, deleteContactController, getContactsController, detailsContactController} from './contactController'


// authController
export const authController={
    registerController: registerController,
    loginController: loginController,
    refreshTokenController: refreshTokenController,
    logoutController: logoutController
}
// userController
export const userController = {
    getUserController: getUserController,
    updateUserController: updateUserController,
    deleteUserController : deleteUserController,
}
// featureController
export const featuresController = {
    createFeaturesController: createFeaturesController,
    getFeaturesController: getFeaturesController,
    detailsFeaturesController: detailsFeaturesController,
    updateFeaturesController : updateFeaturesController,
    deleteFeaturesController: deleteFeaturesController
}

// categoriesController
export const categoriesController = {
  createCategoryController: createCategoryController,
  getCategoriesController: getCategoriesController,
  getCategoryDetailsController: getCategoryDetailsController,
  updateCategoryController: updateCategoryController,
  deleteCategoryController: deleteCategoryController,
};
// PlanController

export const planController = {
  createPlanController: createPlanController,
  getPlansController: getPlansController,
  detailsPlanController: detailsPlanController,
  updatePlanController: updatePlanController,
  deletePlanController: deletePlanController,
};

// contactController
export const contactController = {
  createContactController: createContactController,
  getContactsController: getContactsController,
  detailsContactController: detailsContactController,
  updateContactController: updateContactController,
  deleteContactController: deleteContactController,
};