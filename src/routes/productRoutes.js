// routes for product api

const router = require("express").Router();
const ctrl = require("../controllers/productController");
const {protect} = require('../middleware/authMiddleware');
const {authorize} = require('../middleware/roleMiddleware');

//admin only
router.post("/",
    protect,
    authorize("ADMIN"),
    ctrl.createProduct);
router.put(
    "/:id",
    protect,
    authorize("ADMIN"),
    ctrl.updateProduct
)
router.delete("/:id", protect, authorize("ADMIN"),ctrl.deleteProduct);
router.get("/", protect, authorize("ADMIN"), ctrl.getProducts);

// router.post("/", protect, ctrl.createProduct);
// router.get("/", protect, ctrl.getProducts);
// router.get("/:id", protect, ctrl.getProduct);
// router.put("/:id", protect, ctrl.updateProduct);
// router.delete("/:id", protect, ctrl.deleteProduct);
 
module.exports = router;