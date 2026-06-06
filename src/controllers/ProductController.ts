import Product from "../models/Product.model";
import { Request, Response } from "express";

//POST - /api/products
export const addProduct = async (req: Request, res: Response) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json({ data: product });
  } catch (error) {
    console.log(error);
  }
};

//GET - /api/products
export const getproducts = async (req: Request, res: Response) => {
  try {
    const product = await Product.findAll({
      order: [["id", "DESC"]],
    });
    res.status(200).json({ data: product });
  } catch (error) {
    console.log(error);
  }
};

//GET - /api/products/1
export const getProductById = async (req: Request, res: Response) => {
  try {
    const product = await Product.findByPk(req.params.id.toString());
    if (!product) {
      res.status(404).json({ error: "Producto No Encontrado" });
      return;
    }
    res.status(200).json({ data: product });
  } catch (error) {
    console.log(error);
  }
};

//PUT
export const updateProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findByPk(req.params.id.toString());
    if (!product) {
      res.status(404).json({ error: "Producto No Encontrado" });
      return;
    }
    await product.update(req.body);
    await product.save();
    res.status(200).json({ data: product });
  } catch (error) {
    console.log(error);
  }
};

//DELETE
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const product = await Product.findByPk(req.params.id.toString());
    if (!product) {
      res.status(404).json({ error: "Producto No Encontrado" });
      return;
    }
    await product.destroy();
    res.status(200).json({ data: "Producto Eliminado" });
  } catch (error) {
    console.log(error);
  }
};
