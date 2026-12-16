import {useEffect,useMemo,useState} from "react";

import {Routes,Route,Link,NavLink,useNavigate,useLocation,useParams,useSearchParams,Navigate} from "react-router-dom";

import {Menu,Search,ShoppingBag,UserRound,X,ArrowRight,Truck,ShieldCheck,RefreshCw,Minus,Plus,Trash2,Package,Pencil,Instagram,Facebook,SlidersHorizontal,LogOut} from "lucide-react";

import {useStore} from "./StoreContext";

function Navbar(){const [open,setOpen]=useState(false);
const [searchOpen,setSearchOpen]=useState(false);
const [searchText,setSearchText]=useState("");
const {cartCount,user,logout}=useStore();
const nav=useNavigate();
function submitSearch(e){e.preventDefault();
nav(`/shop?search=${encodeURIComponent(searchText.trim())}`);
setSearchOpen(false);
setOpen(false);
}return <header className="header">
<div className="announcement">THE HOME OF FOOTBALL CULTURE · KITZONE SAMPLE STORE</div>
<div className="navbar container">
<button className="icon mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Menu">{open?<X/>:<Menu/>}</button>
<Link to="/" className="brand" onClick={()=>setOpen(false)}>KIT<span>ZONE</span>
<small>FOOTBALL CULTURE</small>
</Link>
<nav className={open?"nav-links open":"nav-links"}>
<NavLink to="/" onClick={()=>setOpen(false)}>Home</NavLink>
<NavLink to="/shop" onClick={()=>setOpen(false)}>All Jerseys</NavLink>
</nav>
<div className="nav-actions">{searchOpen&&<form className="nav-search-form" onSubmit={submitSearch}>
<input autoFocus value={searchText} onChange={e=>setSearchText(e.target.value)} placeholder="Search jerseys..." aria-label="Search jerseys"/>
<button className="icon" type="submit" aria-label="Submit search">
<Search/>
</button>
</form>}<button className="icon" onClick={()=>setSearchOpen(v=>!v)} aria-label={searchOpen?"Close search":"Open search"}>{searchOpen?<X/>:<Search/>}</button>{user?<>
<Link className="icon" to={user.role==="admin"?"/admin":"/profile"} aria-label="Account">
<UserRound/>
</Link>
<button className="logout-link" onClick={()=>{logout();
nav("/");
}}>Logout</button>
</>:<Link className="icon" to="/login" aria-label="Login">
<UserRound/>
</Link>}<Link className="icon cart-icon" to="/cart" aria-label="Cart">
<ShoppingBag/>
<b>{cartCount}</b>
</Link>
</div>
</div>
</header>;
}
function Footer(){return <footer className="footer">
<div className="container footer-grid">
<div>
<Link to="/" className="brand footer-brand">KIT<span>ZONE</span>
<small>FOOTBALL CULTURE</small>
</Link>
<p>For the love of the game. Discover football shirts inspired by clubs, countries and unforgettable moments.</p>
</div>
<div>
<h4>SHOP</h4>
<Link to="/shop">All jerseys</Link>
<Link to="/shop?type=Club">Club shirts</Link>
<Link to="/shop?type=National%20Team">National teams</Link>
<Link to="/shop?type=Retro">Retro</Link>
</div>
<div>
<h4>ACCOUNT</h4>
<Link to="/profile">My account</Link>
<Link to="/cart">Shopping bag</Link>
<a href="mailto:hello@kitzone.example">Contact</a>
</div>
<div>
<h4>FOLLOW THE GAME</h4>
<p className="social">
<Instagram/> Instagram <Facebook/> Facebook</p>
<small>Sample project · Demo product listings</small>
</div>
</div>
<div className="container footer-bottom">© {new Date().getFullYear()} KITZONE <span>YOUR CLUB. YOUR COLORS. YOUR KIT.</span>
</div>
</footer>;
}
function ProductCard({p}){const {addToCart}=useStore();
return <article className="product-card">
<Link to={`/product/${p.id}`} className="product-photo">
<img src={p.image} alt={p.name} referrerPolicy="no-referrer" onError={(e)=>{e.currentTarget.onerror=null;
e.currentTarget.src="/jersey-image-fallback.svg";
}}/>
<span>{p.type}</span>
</Link>
<div className="product-info">
<small className="eyebrow">{p.club}</small>
<Link to={`/product/${p.id}`} className="product-name">{p.name}</Link>
<small className="muted">{p.season} · {p.league}</small>
<div className="product-price">
<strong>฿{p.price.toLocaleString("en-US")}</strong>
<button className="quick-add" onClick={()=>{addToCart(p,p.sizes[0]);
window.alert(`Added to bag in size ${p.sizes[0]}`);
}} aria-label="Quick add">
<ShoppingBag size={17}/>
</button>
</div>
</div>
</article>;
}
function Home(){const {products}=useStore();
return <>
<section className="hero">
<div className="hero-copy">
<small className="eyebrow">THE BEAUTIFUL GAME STARTS HERE</small>
<h1>WEAR THE<br/>
<em>PASSION.</em>
</h1>
<p>From iconic club colours to international pride. Find the shirt that tells your football story.</p>
<Link to="/shop" className="button primary">EXPLORE THE COLLECTION <ArrowRight size={17}/>
</Link>
<small className="hero-caption">● BUILT FOR SUPPORTERS. INSPIRED BY FOOTBALL.</small>
</div>
<div className="hero-image">
<img src="https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1400&q=90" alt="Football stadium"/>
</div>
</section>
<section className="container benefits">
<div>
<Truck/>
<span>
<b>DELIVERY OPTIONS</b>
<small>Shipping information at checkout</small>
</span>
</div>
<div>
<ShieldCheck/>
<span>
<b>SHOP WITH CONFIDENCE</b>
<small>Clear product descriptions</small>
</span>
</div>
<div>
<RefreshCw/>
<span>
<b>SUPPORT WHEN YOU NEED IT</b>
<small>Contact our store team</small>
</span>
</div>
</section>
<section className="container section">
<div className="section-heading">
<div>
<small className="eyebrow">FIND YOUR COLOURS</small>
<h2>SHOP BY COLLECTION</h2>
</div>
<Link className="inline-link" to="/shop">VIEW ALL <ArrowRight size={16}/>
</Link>
</div>
<div className="collections">{[["Club Jerseys","/shop?type=Club","https://focidrukker.cdn.shoprenter.hu/custom/focidrukker/image/cache/w1048h1048wt1q100/fcdrmanunitedmez1.png.webp?lastmod=1752226783.1582213581"],["National Teams","/shop?type=National%20Team","https://images.footballfanatics.com/argentina-national-team/mens-adidas-lionel-messi-white/light-blue-argentina-national-team-2022-winners-home-replica-jersey_pi5279000_altimages_ff_5279386-37069dd8eb17664c7ad1alt2_full.jpg?_hv=2&w=1018"],["Retro Collection","/shop?type=Retro","https://www.todocamisetasfutbol.com/4058-thickbox_default/camiseta-retro-brasil-1-1970.jpg"],["Goalkeeper Shirts","/shop?type=Goalkeeper","https://www.prokeepersline.com/media/2b/52/93/1713148914/adidas-adipro-20-gk-ls-glory-purple-semi-solar-gre-jpg_6effa86919418837.jpg?ts=1713148914"]].map(([title,url,img],i)=>
<Link to={url} className="collection" key={title}>
<img src={img} alt={title}/>
<div>
<small>0{i+1} / COLLECTION</small>
<h3>{title}</h3>
<b>SHOP COLLECTION ↗</b>
</div>
</Link>)}</div>
</section>
<section className="section featured">
<div className="container">
<div className="section-heading">
<div>
<small className="eyebrow">CURATED FOR SUPPORTERS</small>
<h2>FEATURED SHIRTS</h2>
</div>
<Link className="inline-link" to="/shop">SHOP ALL <ArrowRight size={16}/>
</Link>
</div>
<div className="product-grid">{products.slice(0,4).map(p=>
<ProductCard key={p.id} p={p}/>)}</div>
</div>
</section>
<section className="statement">
<div className="container">
<small className="eyebrow">MORE THAN A SHIRT</small>
<h2>IT'S A WAY<br/>OF LIFE.</h2>
<p>Every colour carries a memory. Every badge tells a story. Find the kit that represents yours.</p>
<Link to="/shop" className="button light">FIND YOUR KIT <ArrowRight size={17}/>
</Link>
</div>
</section>
</>;
}
function Shop(){const {products}=useStore();
const [params]=useSearchParams();
const [term,setTerm]=useState(params.get("search")||"");
const [type,setType]=useState(params.get("type")||"All");
const [sort,setSort]=useState("featured");
useEffect(()=>{setTerm(params.get("search")||"");
setType(params.get("type")||"All");
},[params]);
const result=useMemo(()=>{let a=products.filter(p=>(type==="All"||p.type===type)&&[p.name,p.club,p.league,p.season].some(v=>v.toLowerCase().includes(term.toLowerCase())));
if(sort==="low")a.sort((x,y)=>x.price-y.price);
if(sort==="high")a.sort((x,y)=>y.price-x.price);
if(sort==="name")a.sort((x,y)=>x.name.localeCompare(y.name));
return a;
},[products,type,term,sort]);
return <main>
<div className="title-band">
<div className="container">
<small className="eyebrow">THE KITZONE STORE</small>
<h1>ALL JERSEYS</h1>
<p>Find your club. Represent your colours.</p>
</div>
</div>
<div className="container shop-layout">
<aside className="filters">
<h3>
<SlidersHorizontal size={16}/> FILTERS</h3>
<h4>COLLECTION</h4>{["All","Club","National Team","Retro","Goalkeeper"].map(t=>
<button className={type===t?"selected":""} key={t} onClick={()=>setType(t)}>{t==="All"?"All jerseys":t}</button>)}<button className="clear" onClick={()=>{setType("All");
setTerm("");
setSort("featured");
}}>CLEAR FILTERS</button>
</aside>
<section>
<div className="toolbar">
<label className="search">
<Search/>
<input value={term} onChange={e=>setTerm(e.target.value)} placeholder="Search clubs, countries or shirts..."/>
</label>
<select value={sort} onChange={e=>setSort(e.target.value)}>
<option value="featured">Featured</option>
<option value="low">Price: Low to high</option>
<option value="high">Price: High to low</option>
<option value="name">Name A–Z</option>
</select>
</div>
<div className="result-line">{result.length} PRODUCTS <span>{type.toUpperCase()}</span>
</div>{result.length?<div className="product-grid">{result.map(p=>
<ProductCard key={p.id} p={p}/>)}</div>:<div className="empty">
<Search/>
<h2>NO SHIRTS FOUND</h2>
<p>Try another search or collection.</p>
<button className="button primary" onClick={()=>{setType("All");
setTerm("");
}}>RESET FILTERS</button>
</div>}</section>
</div>
</main>;
}
function ProductDetails(){const {id}=useParams();
const {products,addToCart}=useStore();
const p=products.find(x=>x.id===id);
const [size,setSize]=useState(p?.sizes?.[1]||p?.sizes?.[0]||"");
const [qty,setQty]=useState(1);
const [notice,setNotice]=useState("");
if(!p)return <main className="container empty">
<h2>PRODUCT NOT FOUND</h2>
<Link to="/shop" className="button primary">BACK TO SHOP</Link>
</main>;
return <main className="container detail-page">
<Link className="back" to="/shop">← BACK TO SHOP</Link>
<div className="detail-grid">
<div className="detail-photo">
<img src={p.image} alt={p.name} referrerPolicy="no-referrer" onError={(e)=>{e.currentTarget.onerror=null;
e.currentTarget.src="/jersey-image-fallback.svg";
}}/>
</div>
<div className="detail-copy">
<small className="eyebrow">{p.club} / {p.type}</small>
<h1>{p.name}</h1>
<p className="muted">{p.season} · {p.league}</p>
<h2>฿{p.price.toLocaleString("en-US")}</h2>
<p className="description">{p.description}</p>
<hr/>
<b className="label">SELECT SIZE</b>
<div className="sizes">{p.sizes.map(s=>
<button className={size===s?"chosen":""} key={s} onClick={()=>setSize(s)}>{s}</button>)}</div>
<div className="qty-row">
<b className="label">QUANTITY</b>
<div className="quantity">
<button onClick={()=>setQty(Math.max(1,qty-1))}>
<Minus size={14}/>
</button>{qty}<button onClick={()=>setQty(Math.min(p.stock,qty+1))}>
<Plus size={14}/>
</button>
</div>
<small>{p.stock} available</small>
</div>
<button className="button primary add-detail" disabled={!p.stock} onClick={()=>{addToCart(p,size,qty);
setNotice(`${p.name} (${size}) added to your bag.`);
}}>ADD TO BAG <ShoppingBag size={17}/>
</button>{notice&&<p className="notice">{notice}</p>}<div className="specs">
<p>
<span>CLUB / COUNTRY</span>
<b>{p.club}</b>
</p>
<p>
<span>COLOUR</span>
<b>{p.colors.join(", ")}</b>
</p>
<p>
<span>PRODUCT TYPE</span>
<b>{p.type}</b>
</p>
</div>
</div>
</div>
</main>;
}
function Cart(){const {cart,cartTotal,updateQty,removeItem}=useStore();
return <main className="container content-page">
<div className="page-intro">
<small className="eyebrow">YOUR SELECTION</small>
<h1>SHOPPING BAG</h1>
<p>{cart.length} different items in your bag</p>
</div>{!cart.length?<div className="empty">
<ShoppingBag size={36}/>
<h2>YOUR BAG IS EMPTY</h2>
<p>Looks like you haven't found your kit yet.</p>
<Link className="button primary" to="/shop">EXPLORE JERSEYS</Link>
</div>:<div className="cart-layout">
<div>{cart.map(item=>
<article className="cart-item" key={item.productId+item.size}>
<img src={item.image} alt={item.name} referrerPolicy="no-referrer" onError={(e)=>{e.currentTarget.onerror=null;
e.currentTarget.src="/jersey-image-fallback.svg";
}}/>
<div>
<small className="eyebrow">{item.club}</small>
<h3>{item.name}</h3>
<p>Size: {item.size}</p>
<b>฿{item.price.toLocaleString("en-US")}</b>
<div className="quantity">
<button onClick={()=>updateQty(item.productId,item.size,item.quantity-1)}>
<Minus size={13}/>
</button>{item.quantity}<button onClick={()=>updateQty(item.productId,item.size,item.quantity+1)}>
<Plus size={13}/>
</button>
</div>
</div>
<button className="remove" onClick={()=>removeItem(item.productId,item.size)} aria-label="Remove">
<Trash2/>
</button>
</article>)}</div>
<aside className="summary">
<h2>ORDER SUMMARY</h2>
<p>
<span>Subtotal</span>
<b>฿{cartTotal.toLocaleString("en-US")}</b>
</p>
<p>
<span>Shipping</span>
<span>Calculated later</span>
</p>
<p className="total">
<span>Estimated total</span>
<b>฿{cartTotal.toLocaleString("en-US")}</b>
</p>
<small>Continue to enter your delivery details and place your order. Online payment is not connected yet.</small>
<Link className="button primary" to="/checkout">PROCEED TO CHECKOUT</Link>
<Link to="/shop">CONTINUE SHOPPING</Link>
</aside>
</div>}</main>;
}
function Checkout() {
  const { cart, cartTotal, createOrder, user } = useStore();
  const [form, setForm] = useState({
    fullName: user?.name || "",
    phone: "",
    address: "",
    city: "Bangkok",
    postalCode: ""
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const nav = useNavigate();

  function change(e) {
    setForm((old) => ({ ...old, [e.target.name]: e.target.value }));
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const order = await createOrder(form);
      nav("/order-success", { replace: true, state: { order } });
    } catch (err) {
      setError(err.message || "Unable to place your order.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!cart.length) {
    return <main className="container content-page">
      <div className="empty">
        <h1>YOUR BAG IS EMPTY</h1>
        <p>Add a jersey before proceeding to checkout.</p>
        <Link className="button primary" to="/shop">EXPLORE JERSEYS</Link>
      </div>
    </main>;
  }

  return <main className="container content-page">
    <div className="page-intro">
      <small className="eyebrow">ALMOST YOURS</small>
      <h1>CHECKOUT</h1>
      <p>Enter your delivery details to place your order.</p>
    </div>
    <div className="cart-layout">
      <section className="auth-card checkout-card">
        <h2>DELIVERY INFORMATION</h2>
        <form onSubmit={submit}>
          <label>Full name
            <input name="fullName" required value={form.fullName} onChange={change} />
          </label>
          <label>Phone number
            <input name="phone" type="tel" required value={form.phone} onChange={change} placeholder="Your phone number" />
          </label>
          <label>Street address
            <textarea name="address" required value={form.address} onChange={change} placeholder="House number, street, building..." rows={3} />
          </label>
          <label>City
            <input name="city" required value={form.city} onChange={change} />
          </label>
          <label>Postal code
            <input name="postalCode" required value={form.postalCode} onChange={change} />
          </label>
          <p className="muted">Demo checkout: this creates an order in the database. Online payment is not connected.</p>
          {error && <p className="error">{error}</p>}
          <button className="button primary" type="submit" disabled={submitting}>
            {submitting ? "PLACING ORDER..." : "PLACE ORDER"}
          </button>
        </form>
      </section>
      <aside className="summary">
        <h2>ORDER SUMMARY</h2>
        {cart.map((item) => (
          <p key={item.productId + item.size}>
            <span>{item.name} · {item.size} × {item.quantity}</span>
            <b>฿{(item.price * item.quantity).toLocaleString("en-US")}</b>
          </p>
        ))}
        <p className="total">
          <span>Total</span>
          <b>฿{cartTotal.toLocaleString("en-US")}</b>
        </p>
        <small>Shipping charges are not included in this demo.</small>
        <Link to="/cart">BACK TO BAG</Link>
      </aside>
    </div>
  </main>;
}

function OrderSuccess() {
  const location = useLocation();
  const order = location.state?.order;
  return <main className="container content-page">
    <div className="empty order-success">
      <small className="eyebrow">KITZONE ORDER</small>
      <h1>THANK YOU FOR YOUR ORDER!</h1>
      <p>Your order has been submitted successfully.</p>
      {order?._id && <p><b>Order number:</b> {order._id}</p>}
      {order?.totalAmount != null && (
        <p><b>Order total:</b> ฿{Number(order.totalAmount).toLocaleString("en-US")}</p>
      )}
      <p className="muted">This is a demo checkout. No online payment has been taken.</p>
      <Link className="button primary" to="/shop">CONTINUE SHOPPING</Link>
    </div>
  </main>;
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useStore();
  const nav = useNavigate();
  const loc = useLocation();

  async function submit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const loggedInUser = await login(email, password);
      nav(loc.state?.from?.pathname || (loggedInUser.role === "admin" ? "/admin" : "/profile"), { replace: true });
    } catch (err) {
      setError(err.message || "Unable to log in.");
    } finally {
      setSubmitting(false);
    }
  }

  return <main className="auth-wrap">
    <div className="auth-card">
      <small className="eyebrow">WELCOME BACK</small>
      <h1>LOGIN TO KITZONE</h1>
      <p>Sign in to access your account and saved selections.</p>
      <form onSubmit={submit}>
        <label>Email address<input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></label>
        <label>Password<input type="password" required minLength={6} value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 6 characters" /></label>
        <label className="remember"><input type="checkbox" defaultChecked /> Remember me</label>
        {error && <p className="error">{error}</p>}
        <button className="button primary" disabled={submitting}>{submitting ? "SIGNING IN..." : "SIGN IN"}</button>
      </form>
      <p className="switch">New to KITZONE? <Link to="/signup">Create an account</Link></p>
    </div>
  </main>;
}

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { register } = useStore();
  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (pass.length < 6) return setError("Password must contain at least 6 characters.");
    if (pass !== confirm) return setError("Passwords do not match.");
    setSubmitting(true);
    try {
      await register(name, email, pass);
      nav("/profile", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to create account.");
    } finally {
      setSubmitting(false);
    }
  }

  return <main className="auth-wrap">
    <div className="auth-card">
      <small className="eyebrow">JOIN THE COMMUNITY</small>
      <h1>CREATE ACCOUNT</h1>
      <p>Create your KITZONE account.</p>
      <form onSubmit={submit}>
        <label>Full name<input required value={name} onChange={e => setName(e.target.value)} placeholder="Your name" /></label>
        <label>Email address<input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></label>
        <label>Password<input required minLength={6} type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="At least 6 characters" /></label>
        <label>Confirm password<input required type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Repeat password" /></label>
        {error && <p className="error">{error}</p>}
        <button className="button primary" disabled={submitting}>{submitting ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}</button>
      </form>
      <p className="switch">Already have an account? <Link to="/login">Sign in</Link></p>
    </div>
  </main>;
}

function Protected({ children, admin = false }) {
  const { user } = useStore();
  if (!user) return <Navigate to="/login" replace />;
  if (admin && user.role !== "admin") return <Navigate to="/" replace />;
  return children;
}

function Profile(){const {user,logout,cartCount}=useStore();
const nav=useNavigate();
return <main className="container content-page">
<div className="page-intro">
<small className="eyebrow">YOUR KITZONE</small>
<h1>MY ACCOUNT</h1>
<p>Welcome back, {user.name}.</p>
</div>
<div className="profile-card">
<UserRound size={35}/>
<div>
<h2>{user.name}</h2>
<p>{user.email}</p>
<small>{user.role}</small>
</div>
</div>
<div className="profile-links">
<Link to="/orders">
<Package/>
<span>
<b>My orders</b>
<small>View your order history and status</small>
</span>
</Link>

<Link to="/cart">
<ShoppingBag/>
<span>
<b>Shopping bag</b>
<small>{cartCount} items</small>
</span>
</Link>
<button onClick={()=>{logout();
nav("/");
}}>
<LogOut/>
<span>
<b>Log out</b>
<small>End your session</small>
</span>
</button>
</div>
<p className="demo-note">Your account is connected to KITZONE authentication.</p>
</main>;
}
function Orders() {
  const { getMyOrders } = useStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadOrders() {
      try {
        setLoading(true);
        setError("");
        const result = await getMyOrders();
        if (active) setOrders(result);
      } catch (err) {
        if (active) setError(err.message || "Unable to load your orders.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadOrders();
    return () => { active = false; };
  }, [getMyOrders]);

  return <main className="container content-page">
    <div className="page-intro">
      <small className="eyebrow">YOUR KITZONE</small>
      <h1>MY ORDERS</h1>
      <p>View your previous orders and their latest status.</p>
    </div>

    {loading && <p>Loading your orders...</p>}
    {error && <p className="error">{error}</p>}

    {!loading && !error && orders.length === 0 && (
      <div className="empty">
        <Package size={36}/>
        <h2>NO ORDERS YET</h2>
        <p>Your orders will appear here after you place an order.</p>
        <Link className="button primary" to="/shop">EXPLORE JERSEYS</Link>
      </div>
    )}

    {!loading && !error && orders.length > 0 && (
      <div className="orders-list">
        {orders.map((order) => (
          <article className="order-card" key={order._id || order.id}>
            <div className="order-card-header">
              <div>
                <small>ORDER NUMBER</small>
                <b>{order._id || order.id}</b>
              </div>
              <span className={`order-status status-${String(order.status || "Pending").toLowerCase()}`}>
                {order.status || "Pending"}
              </span>
            </div>
            <div className="order-card-meta">
              <span>{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "Date unavailable"}</span>
              <b>฿{Number(order.totalAmount || 0).toLocaleString("en-US")}</b>
            </div>
            <div className="order-items">
              {(order.items || []).map((item, index) => (
                <div className="order-item" key={`${item._id || item.product || item.name}-${index}`}>
                  {item.image && <img src={item.image} alt={item.name || "Jersey"} />}
                  <span>
                    <b>{item.name || item.product?.name || "Football jersey"}</b>
                    <small>Size: {item.size} · Quantity: {item.quantity}</small>
                  </span>
                  <b>฿{(Number(item.price || 0) * Number(item.quantity || 0)).toLocaleString("en-US")}</b>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    )}
  </main>;
}

function Admin() {
  const { products, saveProduct, deleteProduct } = useStore();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  function start(product) {
    setEditing(product?.id || null);
    setForm(
      product
        ? {
            ...product,
            sizes: product.sizes.join(", "),
            colors: product.colors.join(", ")
          }
        : {
            name: "",
            club: "",
            season: "2025/26",
            type: "Club",
            league: "Premier League",
            price: "",
            sizes: "S, M, L, XL",
            colors: "Black",
            stock: 10,
            image: "https://placehold.co/600x750?text=Jersey",
            description: ""
          }
    );
  }

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    try {
      setSaving(true);
      await saveProduct({
        ...form,
        id: editing || undefined,
        price: Number(form.price),
        stock: Number(form.stock),
        sizes: form.sizes.split(",").map((x) => x.trim()).filter(Boolean),
        colors: form.colors.split(",").map((x) => x.trim()).filter(Boolean)
      });
      setForm(null);
      setEditing(null);
      window.alert("Product saved successfully!");
    } catch (error) {
      window.alert(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this product?")) return;
    try {
      await deleteProduct(id);
      window.alert("Product deleted successfully!");
    } catch (error) {
      window.alert(error.message);
    }
  }

  return (
    <main className="container content-page">
      <div className="admin-head">
        <div>
          <small className="eyebrow">KITZONE CONTROL ROOM</small>
          <h1>PRODUCT MANAGEMENT</h1>
          <p>Manage the sample store catalogue.</p>
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <Link to="/admin/orders" className="button outline">
            MANAGE ORDERS
          </Link>
          <button className="button primary" onClick={() => start(null)}>
            + ADD PRODUCT
          </button>
        </div>
      </div>

      <div className="admin-stats">
        <div>
          <Package />
          <span>
            <small>TOTAL PRODUCTS</small>
            <b>{products.length}</b>
          </span>
        </div>
        <div>
          <span>
            <small>IN STOCK</small>
            <b>{products.filter((p) => p.stock > 0).length}</b>
          </span>
        </div>
        <div>
          <span>
            <small>LOW STOCK</small>
            <b>{products.filter((p) => p.stock <= 5).length}</b>
          </span>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>PRODUCT</th>
              <th>CLUB</th>
              <th>TYPE</th>
              <th>PRICE</th>
              <th>STOCK</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td className="table-product">
                  <img
                    src={p.image}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/jersey-image-fallback.svg";
                    }}
                  />
                  {p.name}
                </td>
                <td>{p.club}</td>
                <td>{p.type}</td>
                <td>฿{p.price}</td>
                <td>{p.stock}</td>
                <td>
                  <button onClick={() => start(p)} aria-label="Edit">
                    <Pencil size={15} />
                  </button>
                  <button onClick={() => handleDelete(p.id)} aria-label="Delete">
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {form && (
        <div className="modal-bg">
          <form className="admin-form" onSubmit={submit}>
            <div className="modal-title">
              <h2>{editing ? "EDIT PRODUCT" : "ADD PRODUCT"}</h2>
              <button type="button" onClick={() => setForm(null)}>
                <X />
              </button>
            </div>

            {[
              ["name", "Product name"],
              ["club", "Club / country"],
              ["season", "Season"],
              ["league", "League"],
              ["price", "Price (THB)"],
              ["stock", "Stock"],
              ["sizes", "Sizes (comma separated)"],
              ["colors", "Colors (comma separated)"],
              ["image", "Image URL"],
              ["description", "Description"]
            ].map(([key, label]) => (
              <label key={key}>
                {label}
                <input
                  name={key}
                  value={form[key] ?? ""}
                  onChange={change}
                  required={["name", "club", "price", "image"].includes(key)}
                />
              </label>
            ))}

            <label>
              Type
              <select name="type" value={form.type} onChange={change}>
                <option>Club</option>
                <option>National Team</option>
                <option>Retro</option>
                <option>Goalkeeper</option>
              </select>
            </label>

            <div className="modal-actions">
              <button
                type="button"
                className="button outline"
                onClick={() => setForm(null)}
              >
                CANCEL
              </button>
              <button className="button primary" disabled={saving}>
                {saving ? "SAVING..." : "SAVE PRODUCT"}
              </button>
            </div>
          </form>
        </div>
      )}

      <p className="demo-note">
        Admin access must also be protected by backend authorization before deployment.
      </p>
    </main>
  );
}



function AdminOrders() {
  const { getAllOrders, updateOrderStatus } = useStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const statuses = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled"
  ];

  async function loadOrders() {
    try {
      setLoading(true);
      setError("");
      const data = await getAllOrders();
      setOrders(data);
    } catch (err) {
      setError(err.message || "Unable to load orders.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  async function handleStatusChange(orderId, newStatus) {
    try {
      setUpdatingId(orderId);
      setError("");

      const updatedOrder = await updateOrderStatus(orderId, newStatus);

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order._id === orderId
            ? {
                ...order,
                ...updatedOrder,
                user: updatedOrder.user?.name ? updatedOrder.user : order.user
              }
            : order
        )
      );
    } catch (err) {
      setError(err.message || "Unable to update order status.");
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <main className="container content-page">
      <div className="admin-head">
        <div>
          <small className="eyebrow">KITZONE CONTROL ROOM</small>
          <h1>ORDER MANAGEMENT</h1>
          <p>View customer orders and update their status.</p>
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <Link to="/admin" className="button outline">BACK TO PRODUCTS</Link>
          <button className="button primary" onClick={loadOrders} disabled={loading}>
            {loading ? "LOADING..." : "REFRESH ORDERS"}
          </button>
        </div>
      </div>

      <div className="admin-stats">
        <div>
          <Package />
          <span>
            <small>TOTAL ORDERS</small>
            <b>{orders.length}</b>
          </span>
        </div>
        <div>
          <span>
            <small>PENDING ORDERS</small>
            <b>{orders.filter((order) => order.status === "Pending").length}</b>
          </span>
        </div>
        <div>
          <span>
            <small>DELIVERED ORDERS</small>
            <b>{orders.filter((order) => order.status === "Delivered").length}</b>
          </span>
        </div>
      </div>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <div className="empty"><p>Loading orders...</p></div>
      ) : orders.length === 0 ? (
        <div className="empty">
          <Package size={36} />
          <h2>NO ORDERS YET</h2>
          <p>Customer orders will appear here after checkout.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ORDER</th>
                <th>CUSTOMER</th>
                <th>ITEMS</th>
                <th>TOTAL</th>
                <th>DATE</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td><b>#{String(order._id).slice(-6).toUpperCase()}</b></td>
                  <td>
                    <b>{order.user?.name || "Unknown customer"}</b>
                    <br />
                    <small>{order.user?.email || "No email"}</small>
                  </td>
                  <td>
                    {(order.items || []).map((item, index) => (
                      <div key={`${item._id || item.product || item.name}-${index}`}>
                        {item.name} ({item.size}) × {item.quantity}
                      </div>
                    ))}
                  </td>
                  <td><b>฿{Number(order.totalAmount || 0).toLocaleString("en-US")}</b></td>
                  <td>
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleDateString()
                      : "—"}
                  </td>
                  <td>
                    <select
                      value={order.status || "Pending"}
                      disabled={updatingId === order._id}
                      onChange={(event) =>
                        handleStatusChange(order._id, event.target.value)
                      }
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                    {updatingId === order._id && <small>Updating...</small>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

function NotFound(){return <main className="container empty">
<h1>PAGE NOT FOUND</h1>
<Link to="/" className="button primary">BACK HOME</Link>
</main>;
}

export default function App(){return <div className="app">
<Navbar/>
<Routes>
<Route path="/" element={<Home/>}/>
<Route path="/shop" element={<Shop/>}/>
<Route path="/product/:id" element={<ProductDetails/>}/>
<Route path="/cart" element={<Cart/>}/>
<Route path="/checkout" element={<Protected><Checkout/></Protected>}/>
<Route path="/order-success" element={<Protected><OrderSuccess/></Protected>}/>
<Route path="/login" element={<Login/>}/>
<Route path="/signup" element={<Signup/>}/>
<Route path="/orders" element={<Protected><Orders/></Protected>}/>
<Route path="/profile" element={<Protected>
<Profile/>
</Protected>}/>
<Route path="/admin" element={<Protected admin>
<Admin/>
</Protected>}/>
<Route path="/admin/orders" element={<Protected admin>
<AdminOrders/>
</Protected>}/>
<Route path="*" element={<NotFound/>}/>
</Routes>
<Footer/>
</div>;
}
