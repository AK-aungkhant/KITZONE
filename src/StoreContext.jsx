
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

const StoreContext = createContext(null);

const API_URL = "https://kitzone-1pta.onrender.com/api/products";
const AUTH_URL = "https://kitzone-1pta.onrender.com/api/auth";
const ORDER_URL = "https://kitzone-1pta.onrender.com/api/orders";

function load(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState("");

  const [cart, setCart] = useState(() => load("kitzone_cart", []));
  const [user, setUser] = useState(() => load("kitzone_user", null));
  const [token, setToken] = useState(
    () => localStorage.getItem("kitzone_token") || ""
  );

  // GET: Load products from MongoDB
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoadingProducts(true);
        setProductsError("");

        const response = await fetch(API_URL);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load products");
        }

        setProducts(
          (result.products || result.data || []).map((product) => ({
            ...product,
            id: product.id || product._id,
            club: product.club || product.team || "",
            type: product.type || product.category || "",
            sizes: product.sizes || [],
            colors: product.colors || []
          }))
        );
      } catch (error) {
        console.error("Product loading error:", error);
        setProductsError(error.message);
      } finally {
        setLoadingProducts(false);
      }
    }

    fetchProducts();
  }, []);

  // Persist cart, user and JWT token in this browser
  useEffect(() => {
    localStorage.setItem("kitzone_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (user) localStorage.setItem("kitzone_user", JSON.stringify(user));
    else localStorage.removeItem("kitzone_user");
  }, [user]);

  useEffect(() => {
    if (token) localStorage.setItem("kitzone_token", token);
    else localStorage.removeItem("kitzone_token");
  }, [token]);

  // Authentication request
  async function authRequest(endpoint, payload) {
    const response = await fetch(`${AUTH_URL}/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Authentication request failed");
    }

    const authenticatedUser = result.data?.user;
    const authToken = result.data?.token;

    if (!authenticatedUser || !authToken) {
      throw new Error(
        "The server did not return user information and a token."
      );
    }

    setUser(authenticatedUser);
    setToken(authToken);

    return authenticatedUser;
  }

  // POST: Register a customer
  async function register(name, email, password) {
    return authRequest("register", { name, email, password });
  }

  // POST: Log in an existing customer or admin account
  async function login(email, password) {
    return authRequest("login", { email, password });
  }

  // Log out
  function logout() {
    setUser(null);
    setToken("");
  }

  // POST: Create a customer order
  async function createOrder(shippingAddress) {
    if (!token) {
      throw new Error("Please log in before placing an order.");
    }

    if (cart.length === 0) {
      throw new Error("Your shopping cart is empty.");
    }

    const payload = {
      items: cart.map((item) => ({
        product: item.productId,
        size: item.size,
        quantity: item.quantity
      })),
      shippingAddress
    };

    const response = await fetch(ORDER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to create order.");
    }

    // Clear cart only after successful order creation
    setCart([]);

    return result.order;
  }

  // GET: Customer views their own orders
  async function getMyOrders() {
    if (!token) {
      throw new Error("Please log in to view your orders.");
    }

    const response = await fetch(`${ORDER_URL}/my-orders`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to load your orders.");
    }

    return result.orders || [];
  }

  // GET: Admin views all customer orders
  async function getAllOrders() {
    if (!token) {
      throw new Error("Please log in as an admin.");
    }

    const response = await fetch(ORDER_URL, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to load orders.");
    }

    return result.orders || [];
  }

  // PATCH: Admin updates an order status
  async function updateOrderStatus(orderId, status) {
    if (!token) {
      throw new Error("Please log in as an admin.");
    }

    const response = await fetch(
      `${ORDER_URL}/${orderId}/status`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to update order.");
    }

    return result.order;
  }

  // Add product to cart
  function addToCart(product, size, qty = 1) {
    setCart((old) => {
      const found = old.find(
        (item) =>
          item.productId === product.id && item.size === size
      );

      if (found) {
        return old.map((item) =>
          item.productId === product.id && item.size === size
            ? {
                ...item,
                quantity: Math.min(
                  item.quantity + qty,
                  product.stock
                )
              }
            : item
        );
      }

      return [
        ...old,
        {
          productId: product.id,
          name: product.name,
          club: product.club,
          price: product.price,
          image: product.image,
          size,
          quantity: Math.min(qty, product.stock)
        }
      ];
    });
  }

  // Update cart quantity
  function updateQty(id, size, qty) {
    if (qty < 1) {
      removeItem(id, size);
      return;
    }

    setCart((old) =>
      old.map((item) =>
        item.productId === id && item.size === size
          ? { ...item, quantity: qty }
          : item
      )
    );
  }

  // Remove item from cart
  function removeItem(id, size) {
    setCart((old) =>
      old.filter(
        (item) =>
          !(item.productId === id && item.size === size)
      )
    );
  }

  // POST: Create product / PUT: Update product
  async function saveProduct(product) {
    const isEditing = Boolean(product.id);
    const url = isEditing
      ? `${API_URL}/${product.id}`
      : API_URL;

    const { id, ...payload } = product;

    const response = await fetch(url, {
      method: isEditing ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to save product");
    }

    const rawProduct =
      result.data || result.product || result;

    const savedProduct = {
      ...rawProduct,
      id: rawProduct.id || rawProduct._id,
      club: rawProduct.club || rawProduct.team || "",
      type: rawProduct.type || rawProduct.category || "",
      sizes: rawProduct.sizes || [],
      colors: rawProduct.colors || []
    };

    if (!savedProduct.id) {
      throw new Error("Backend did not return the saved product");
    }

    setProducts((old) =>
      isEditing
        ? old.map((item) =>
            item.id === savedProduct.id ? savedProduct : item
          )
        : [savedProduct, ...old]
    );

    return savedProduct;
  }

  // DELETE: Delete product
  async function deleteProduct(id) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: token
        ? { Authorization: `Bearer ${token}` }
        : {}
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to delete product");
    }

    setProducts((old) =>
      old.filter((product) => product.id !== id)
    );
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const value = useMemo(
    () => ({
      products,
      loadingProducts,
      productsError,
      cart,
      user,
      token,
      cartCount,
      cartTotal,
      addToCart,
      updateQty,
      removeItem,
      register,
      login,
      logout,
      createOrder,
      getMyOrders,
      getAllOrders,
      updateOrderStatus,
      saveProduct,
      deleteProduct
    }),
    [
      products,
      loadingProducts,
      productsError,
      cart,
      user,
      token,
      cartCount,
      cartTotal,
      createOrder,
      getMyOrders,
      getAllOrders,
      updateOrderStatus
    ]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const value = useContext(StoreContext);

  if (!value) {
    throw new Error("useStore must be inside StoreProvider");
  }

  return value;
}
