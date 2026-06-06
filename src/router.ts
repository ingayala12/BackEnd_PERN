import { Router } from "express";
import { Request, Response } from "express";
import Product from "./models/Product.model";
import {
  addProduct,
  deleteProduct,
  getProductById,
  getproducts,
  updateProduct,
} from "./controllers/ProductController";
import { validationProduct } from "./middlewares/validation";
import { body, param } from "express-validator";

const router = Router();

//POST -  /api/products
router.post(
  "/api/products",
  body("name").notEmpty().withMessage("El nombre es obligatorio"),
  body("price")
    .isNumeric()
    .withMessage("Precio no valido")
    .custom((value) => value > 0)
    .withMessage("Precio debe ser mayor a cero"),
  validationProduct,
  addProduct,
);
//GET -  /api/products
router.get("/api/products", validationProduct, getproducts);

//GET - /api/products/1
router.get(
  "/api/products/:id",
  param("id").isInt().withMessage("ID No Valido"),
  validationProduct,
  getProductById,
);

//PUT - /api/products/1
router.put(
  "/api/products/:id",
  param("id").isInt().withMessage("ID No Valido"),
  body("name").notEmpty().withMessage("El nombre es obligatorio"),
  body("price")
    .isNumeric()
    .withMessage("Precio no valdo")
    .custom((value) => value > 0)
    .withMessage("El precio debe ser mayor a cero"),
  validationProduct,
  updateProduct,
);

//DELETE
router.use(
  "/api/products/:id",
  param("id").isInt().withMessage("ID No Valido"),
  validationProduct,
  deleteProduct,
);

export default router;
