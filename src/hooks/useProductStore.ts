import { useCartStore } from "../store/cart-store";
import { usePackageStore } from "../store/packages-store";

export const useProductStore = (mode: "cart" | "package" | "edit-package") => {

  const cart = useCartStore();
  const pkg = usePackageStore();

  return mode === "package" ? pkg : mode === "edit-package" ? pkg : cart;
};
