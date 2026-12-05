import {collection, getDocs} from "firebase/firestore";
import { db } from "../../../Firestore/config";

const valid_coupons = collection (db, "Cupones");

export const  readCupones = async () => {
    const resp = await getDocs(valid_coupons);
    return resp.docs.map((cupones) => (
        {
            ...cupones.data(),
            id: cupones.id
        }
    ));
}
