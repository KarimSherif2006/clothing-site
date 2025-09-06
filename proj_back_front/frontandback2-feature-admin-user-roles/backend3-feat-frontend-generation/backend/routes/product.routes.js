const express = require("express");
const router = express.Router();
const productController = require("../controllers/product.controller");
const { protect, adminOnly } = require("../middleware/auth.middleware");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); 
  },
  filename: function (req, file, cb) {
    cb(
      null,
      Date.now() + path.extname(file.originalname) 
    );
  },
});

const upload = multer({ storage: storage });


router.post(
  "/",
  protect,
  adminOnly,
  upload.single("image"), 
  productController.createProduct
);

router.get("/", productController.getProducts);
router.get("/:id", productController.getProductById);

router.patch(
  "/:id",
  protect,
  adminOnly,
  upload.single("image"),
  productController.updateProduct
);

router.delete("/:id", protect, adminOnly, productController.deleteProduct);

module.exports = router;
