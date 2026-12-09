import{
    addDoc,
    collection,
    doc,
    getDoc,
    getDocs,
    query,
    where,
    updateDoc,
    deleteDoc,
} from "firebase/firestore";
import { db } from "../firebase/config";

const productsRef = collection(db, "products");



/** TRAER PRODUCTOS **/ 

export const getProducts = async () => {
    try{
        const snapshot =await getDocs(productsRef);
        const productsFormat = snapshot.docs.map((doc) => {
            return {id: doc.id, ...doc.data()};
        });

        return productsFormat;
    } catch (error) {
        console.error("Error al traer producto: ", error);
        throw error;}
};


/** TRAER PRODUCTO POR ID **/ 

export const getProductById = async (id) => {
    try{
        const productRef = doc(productsRef, id);
        const snapshot = await getDoc(productRef);

        if(snapshot.exists()) {
            const product = {id: snapshot.id, ...snapshot.data()};
            console.log("Doc:", product);
            return product;
        } else{
            return null;
        }
    } catch (error) {
        console.error("Error al traer producto por ID:", error);
        throw error;
    }   
};


/** FILTRAR PRODUCTO POR CATEGORIA **/

export const getByCategory = async (category) => {
  try {
    let queryRef;

    if (category) {
      queryRef = query(productsRef, where("category", "==", category));
    } else {
      queryRef = productsRef;
    }


    const snapshot = await getDocs(queryRef);

    const productsFormat = snapshot.docs.map((doc) => {
      return { id: doc.id, ...doc.data() };
    });
    return productsFormat;
  } catch (error) {
    console.error("Error al filtrar productos:", error);
    throw error;
  }
};

/** FILTRAR PRODUCTO POR NOMBRE **/

export const getByName = async (name) => {
  try {
    let queryRef;

    if (name) {
      queryRef = query(productsRef, where("name", "==", name));
    } else {
      queryRef = productsRef;
    }


    const snapshot = await getDocs(queryRef);

    const productsFormat = snapshot.docs.map((doc) => {
      return { id: doc.id, ...doc.data() };
    });
    return productsFormat;
  } catch (error) {
    console.error("Error al filtrar productos:", error);
    throw error;
  }
};


/** ALTA DE PRODUCTO**/

export const createProduct = async (id, updatedData) => {
    try{
        const docRef = await addDoc(productsRef, productData);
        return docRef.id;

    } catch (error) {
        console.error("Error al crear producto:", error);
        throw error;
    }
};

/** MODIFICAR PRODUCTO**/
export const updateProduct = async (id,productData) => {
    try{
        const productRef = doc(productsRef, id);
        await updateDoc(productRef, productData);
        return {id, ...productData};
    } catch (error) {
        console.error("Error al modificar Producto: ", error);
        throw error;
    }
}


/** ELIMINAR PRODUCTO**/
export const deleteProduct = async (id) => {
    try{
        const productRef = doc(productsRef, id);
        await deleteDoc(productRef);
        return id;
    } catch (error) {
        console.error("Error al eliminar Producto: ", error);
        throw error;
    }
}