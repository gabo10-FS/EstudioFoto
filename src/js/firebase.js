// src/js/firebase.js
import { initializeApp } from "firebase/app";
import { 
    getFirestore, 
    collection, 
    onSnapshot, 
    addDoc, 
    updateDoc,
    deleteDoc, 
    doc 
} from "firebase/firestore";

// Coloca aquí las credenciales que te dio la consola de Firebase
const firebaseConfig = {
    apiKey: "AIzaSyCGutppAo1zN5osNIY3IlXAkkaLg_de_2c",
    authDomain: "moviles-5896e.firebaseapp.com",
    projectId: "moviles-5896e",
    storageBucket: "moviles-5896e.firebasestorage.app",
    messagingSenderId: "578825345493",
    appId: "1:578825345493:web:183fc3ab140e295f1f455c"
};

// Inicializar Firebase y Firestore
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

/**
 * Escucha los cambios en la colección 'productos' de Firestore
 * y ejecuta un callback cada vez que la base de datos cambie.
 */
export function escucharBaseDeDatos(callback) {
    const productosRef = collection(db, "productos");
    
    // onSnapshot es el truco para que Web y Móvil se actualicen al mismo tiempo
    return onSnapshot(productosRef, (snapshot) => {
        const productos = [];
        snapshot.forEach((documento) => {
            productos.push({
                id: documento.id,
                ...documento.data()
            });
        });
        callback(productos); // Le enviamos la lista actualizada a la UI
    });
}

/**
 * Inserta un nuevo producto en Firestore
 */
export async function crearProducto(producto) {
    try {
        const productosRef = collection(db, "productos");
        await addDoc(productosRef, producto);
    } catch (error) {
        console.error("Error al insertar producto: ", error);
    }
}

/**
 * Elimina un producto por su ID
 */
export async function eliminarProducto(id) {
    try {
        const productoRef = doc(db, "productos", id);
        await deleteDoc(productoRef);
    } catch (error) {
        console.error("Error al eliminar producto: ", error);
    }
}

/**
 * Actualiza un producto en Firestore
 */
export async function actualizarProducto(id, productoActualizado) {
    try {
        const productoRef = doc(db, "productos", id);
        await updateDoc(productoRef, productoActualizado);
    } catch (error) {
        console.error("Error al actualizar producto: ", error);
    }
}

/**
 * Inserta un nuevo pedido/cita en Firestore
 */
export async function crearPedido(pedido) {
    try {
        const pedidosRef = collection(db, "pedidos");
        await addDoc(pedidosRef, {
            ...pedido,
            fechaCreacion: new Date().toISOString()
        });
    } catch (error) {
        console.error("Error al registrar pedido: ", error);
    }
}

/**
 * Escucha en tiempo real la colección de pedidos de Firestore
 */
export function escucharPedidos(callback) {
    const pedidosRef = collection(db, "pedidos");
    return onSnapshot(pedidosRef, (snapshot) => {
        const pedidos = [];
        snapshot.forEach((documento) => {
            pedidos.push({
                id: documento.id,
                ...documento.data()
            });
        });
        // Ordenar por fecha de creación descendente
        pedidos.sort((a, b) => new Date(b.fechaCreacion) - new Date(a.fechaCreacion));
        callback(pedidos);
    });
}

/**
 * Escucha en tiempo real la colección de usuarios de Firestore
 */
export function escucharUsuarios(callback) {
    const usuariosRef = collection(db, "usuarios");
    return onSnapshot(usuariosRef, (snapshot) => {
        const usuarios = [];
        snapshot.forEach((documento) => {
            usuarios.push({
                id: documento.id,
                ...documento.data()
            });
        });
        callback(usuarios);
    });
}

/**
 * Inserta un nuevo usuario registrado en Firestore
 */
export async function crearUsuario(usuario) {
    try {
        const usuariosRef = collection(db, "usuarios");
        await addDoc(usuariosRef, usuario);
    } catch (error) {
        console.error("Error al registrar usuario: ", error);
    }
}

/**
 * Actualiza el estado de un pedido en Firestore
 */
export async function actualizarEstadoPedido(id, nuevoEstado) {
    try {
        const pedidoRef = doc(db, "pedidos", id);
        await updateDoc(pedidoRef, { estado: nuevoEstado });
    } catch (error) {
        console.error("Error al actualizar estado del pedido: ", error);
    }
}