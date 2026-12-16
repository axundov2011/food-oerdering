import ProductImage from "@/components/products/ProductImage";
import Link from "next/link";
import axios from "axios";
import { useFormik } from "formik";
import { useRouter } from "next/router";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import Title from "../../components/ui/Title";
import Input from "@/components/form/Input";
import styles from "./index.module.scss";
import { reset, selectTotal, setQuantity } from "@/redux/cartSlice";
import { checkoutSchema } from "@/schema/order";
import User from "@/models/User";
import dbConnect from "@/util/dbConnect";
import { getUserId } from "@/util/auth";
import { SIZES, formatPrice } from "@/util/constants";
import { getErrorMessage } from "@/util/getErrorMessage";

const Cart = ({ isLoggedIn, phoneNumber, address }) => {
  const products = useSelector((state) => state.cart.products);
  const total = useSelector(selectTotal);
  const dispatch = useDispatch();
  const { push } = useRouter();

  const formik = useFormik({
    initialValues: { phoneNumber, address },
    validationSchema: checkoutSchema,
    onSubmit: async (values) => {
      try {
        // Prices are not sent: the server takes them from the database
        const res = await axios.post("/api/orders", {
          ...values,
          items: products.map((item) => ({
            productId: item.productId,
            size: item.size,
            extras: item.extras.map((extra) => extra._id),
            quantity: item.quantity,
          })),
        });
        dispatch(reset());
        await push(`/order/${res.data._id}`);
      } catch (err) {
        toast.error(getErrorMessage(err));
      }
    },
  });

  const changeQuantity = (item, step) =>
    dispatch(setQuantity({ key: item.key, quantity: item.quantity + step }));

  const fieldProps = (name) => ({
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
                  <td className={styles.flexCenter}>
                    <ProductImage product={item} alt="" width={50} height={50} />
                    <span>{item.title}</span>
                  </td>
                  <td>{SIZES[item.size]}</td>
                  <td>{item.extras.map((extra) => extra.text).join(", ") || "-"}</td>
                  <td>{formatPrice(item.price)}</td>
                  <td>
                    <button
                      className="px-3 text-lg"
                      onClick={() => changeQuantity(item, -1)}
                      aria-label={item.quantity === 1 ? "Remove" : "Decrease"}
                    >
                      −
                    </button>
                    {item.quantity}
                    <button
                      className="px-3 text-lg"
                      onClick={() => changeQuantity(item, 1)}
                      aria-label="Increase"
                    >
                      +
                    </button>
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

export const getServerSideProps = async ({ req, res }) => {
  const userId = await getUserId(req, res);
  let user = null;
  if (userId) {
    await dbConnect();
    user = await User.findById(userId);
  }
  return {
    props: {
      isLoggedIn: Boolean(user),
      phoneNumber: user?.phoneNumber ?? "",
      address: user?.address ?? "",
    },
  };
};

export default Cart;
