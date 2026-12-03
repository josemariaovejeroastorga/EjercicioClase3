import {collection, getDocs, doc, setDoc, getDoc, updateDoc,
deleteDoc} from "firebase/firestore";
import { db } from "../../Firestore/config";

const productosDB = collection (db, "productos");

export const  readProductos = async () => {
    const resp = await getDocs(productosDB);
    return resp.docs.map((documento) => (
        {
            ...documento.data(),
            id: documento.id
        }
    ));
}

export const crearProducto = async (producto) => {
    const {id, ...datosProducto} = producto;
    if (!id?.trim()){
        throw new Error('El ID es obligatorio');
    }
const idLimpio = id.trim();
const docRef = doc(db, "productos", idLimpio);

const documentoExistente = await getDoc(docRef);

if (documentoExistente.exists()) {
    return null;
}  await getDoc(docRef, datosProducto);
  return { ...datosProducto, id: idLimpio };
};
export const actualizarProducto = async (producto) => {
    const {id, ...datosProducto } = producto;

    if (!id?.trim()) {
        throw new Error('El ID es obligatorio');
        }
    const idLimpio = id.trim ();
    const docRef = doc (db, 'productos', idLimpio);
    await updateDoc (docRef, datosProducto);
    return { ...datosProducto, id:idLimpio};

};
export const eliminarProducto = async (id) => {
    const docRef = doc(db, "productos", id);

    await deleteDoc(docRef);
};