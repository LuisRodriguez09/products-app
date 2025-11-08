import { productsApi } from "@/core/api/productsApi";
import { Product } from "../interfaces/product.interface";

export const updateCreateProduct = (product: Partial<Product>) => {
  product.stock = isNaN(Number(product.stock)) ? 0 : product.stock;
  product.price = isNaN(Number(product.stock)) ? 0 : product.stock;

  if (product.id && product.id !== "new") {
    return updateProduct(product);
  }

  return createProduct(product);
};

const updateProduct = async (product: Partial<Product>) => {
  const { id, images = [], user, ...rest } = product;

  try {
    const { data } = await productsApi.patch<Product>(`/products/${id}`, { ...rest });
    return data;
  } catch (error) {
    throw new Error("Error updating product");
  }
};

const createProduct = async (product: Partial<Product>) => {
   const { id, images = [], user, ...rest } = product;

  try {
    const { data } = await productsApi.post<Product>(`/products/`, { ...rest });
    return data;
  } catch (error) {
    throw new Error("Error updating product");
  }
};
