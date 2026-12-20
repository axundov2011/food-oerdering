import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";

// useDispatch and useSelector that already know the shape of our store.
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
