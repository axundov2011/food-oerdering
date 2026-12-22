"use client";

import ProductImage from "@/components/products/ProductImage";
import Link from "next/link";
import axios from "axios";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { toast } from "react-toastify";
import Title from "@/components/ui/Title";
import Input from "@/components/form/Input";
import styles from "./index.module.scss";
import { reset, selectTotal, setQuantity } from "@/redux/cartSlice";
import { checkoutSchema, type CheckoutValues } from "@/schema/order";
import { SIZES, formatPrice } from "@/util/constants";
import { getErrorMessage } from "@/util/getErrorMessage";
import type { CartItem, Order } from "@/types";

type Props = { isLoggedIn: boolean; phoneNumber: string; address: string };

const Cart = ({ isLoggedIn, phoneNumber, address }: Props) => {
  const products = useAppSelector((state) => state.cart.products);
  const total = useAppSelector(selectTotal);
  const dispatch = useAppDispatch();
  const { push } = useRouter();

  const formik = useFormik<CheckoutValues>({
    initialValues: { phoneNumber, address },
    validationSchema: checkoutSchema,
    onSubmit: async (values) => {
      try {
        // Prices are not sent: the server takes them from the database
        const res = await axios.post<Order>("/api/orders", {
          ...values,
          items: products.map((item) => ({
            productId: item.productId,
            size: item.size,
            extras: item.extras.map((extra) => extra._id),
            quantity: item.quantity,
          })),
        });
        dispatch(reset());
        push(`/order/${res.data._id}`);
      } catch (err) {
        toast.error(getErrorMessage(err));
      }
    },
  });

  const changeQuantity = (item: CartItem, step: number) =>
    dispatch(setQuantity({ key: item.key, quantity: item.quantity + step }));

  const fieldProps = (name: keyof CheckoutValues) => ({
    ...formik.getFieldProps(name),
    errorMessage: formik.errors[name],
    touched: formik.touched[name],
  });

  return (
    <div className={styles.container}>
      {/* Cart Table Bölməsi */}
      <div className={styles.cartTable}>
        {products.length === 0 ? (
          <p className="mx-auto">
            Your cart is empty. <Link href="/menu" className="underline">See the menu</Link>
          </p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>SIZE</th>
                <th>EXTRAS</th>
                <th>PRICE</th>
                <th>QUANTITY</th>
              </tr>
            </thead>
            <tbody>
              {products.map((item) => (
                <tr key={item.key}>
                  {/* data-label: the column name shown on phones, where the row is a card */}
                  <td>
                    <div className={styles.product}>
                      <ProductImage product={item} alt="" width={50} height={50} />
                      <span>{item.title}</span>
                    </div>
                  </td>
                  <td data-label="SIZE" className="whitespace-nowrap">{SIZES[item.size]}</td>
                  <td data-label="EXTRAS">
                    <span className={styles.extras}>
                      {item.extras.map((extra) => extra.text).join(", ") || "-"}
                    </span>
                  </td>
                  <td data-label="PRICE" className="whitespace-nowrap">{formatPrice(item.price)}</td>
                  <td data-label="QUANTITY">
                    <div className={styles.quantity}>
                      <button
                        onClick={() => changeQuantity(item, -1)}
                        aria-label={item.quantity === 1 ? "Remove" : "Decrease"}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => changeQuantity(item, 1)} aria-label="Increase">
                        +
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {/* Cart Total Bölməsi */}
      <form className={styles.cartTotal} onSubmit={formik.handleSubmit} noValidate>
        <Title className={styles.title}>CART TOTAL</Title>
        <div className={styles.summary}>
          <b>Total: </b> {formatPrice(total)}
          <br />
          <b>Payment: </b> Cash on delivery
        </div>
        {isLoggedIn ? (
          <>
            <div className="flex flex-col gap-3 mt-4 text-secondary">
              <Input type="tel" placeholder="Phone Number" {...fieldProps("phoneNumber")} />
              <Input type="text" placeholder="Delivery Address" {...fieldProps("address")} />
            </div>
            <button
              type="submit"
              className={styles.btnPrimary}
              disabled={products.length === 0 || formik.isSubmitting}
            >
              CHECKOUT NOW!
            </button>
          </>
        ) : (
          <Link href="/auth/login/login?from=cart" className={styles.btnPrimary}>
            LOG IN TO ORDER
          </Link>
        )}
      </form>
    </div>
  );
};

export default Cart;
