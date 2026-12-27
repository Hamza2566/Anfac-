import React, { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  CarFront,
  Search,
  Plus,
  LogOut,
  Languages,
  Menu,
  X,
  Truck,
  Bus,
  Bike,
  Users,
  Activity,
  Download,
  Upload,
  Printer,
  Copy,
  Eye,
  Pencil,
  Trash2,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  FileSpreadsheet,
  RefreshCw,
  LockKeyhole,
  ArrowLeft,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

const API = "/api";
const dict = {
  en: {
    dashboard: "Dashboard",
    add: "Add New Vehicle",
    tracking: "Vehicle Tracking",
    vehicles: "All Vehicles",
    logout: "Sign out",
    total: "Total registered vehicles",
    bajaj: "Bajaj",
    motorcycle: "Motorcycles",
    taxi: "Taxis",
    minibus: "Minibuses",
    bus: "Buses",
    truck: "Trucks",
    other: "Other",
    recent: "Recently registered",
    quick: "Quick actions",
    register: "Register a vehicle",
    track: "Track a vehicle",
    search: "Search tracking code, plate, driver or phone…",
    driver: "Driver full name",
    national: "National ID number",
    plate: "Vehicle plate number",
    phone: "Phone number",
    owner: "Vehicle owner name",
    type: "Vehicle type",
    vehiclePhoto: "Vehicle photo",
    driverPhoto: "Driver photo",
    gps: "GPS location",
    getGps: "Use my location",
    date: "Registration date",
    status: "Status",
    save: "Save vehicle",
    cancel: "Cancel",
    active: "Active",
    inactive: "Inactive",
    suspended: "Suspended",
    all: "All",
    code: "Tracking code",
    actions: "Actions",
    view: "View",
    edit: "Edit",
    delete: "Delete",
    print: "Print card",
    filterType: "Filter type",
    from: "From date",
    to: "To date",
    notFound: "Vehicle Not Found",
    searchTrack: "Enter vehicle tracking code, plate, driver name or phone",
    find: "Search vehicle",
    registered: "Vehicle Registered Successfully!",
    copy: "Copy tracking code",
    another: "Register another",
    back: "Back to vehicles",
    noVehicles: "No vehicles found",
    page: "Page",
    of: "of",
    login: "Sign in to ANFAC",
    email: "Email address",
    password: "Password",
    signIn: "Sign in",
    loginHint: "Use your organization account to continue.",
    welcome: "Welcome back",
    export: "Export CSV",
    backup: "Backup",
    restore: "Restore",
    changeLang: "Somali",
    registrationCard: "Vehicle registration card",
    publicNote:
      "This record shows the location captured during registration. It is not live GPS tracking.",
    deleteConfirm: "Delete this vehicle permanently?",
    saveChanges: "Save changes",
    overview: "Overview",
    registeredOn: "Registered on",
    location: "Recorded location",
    driverDetails: "Driver details",
    vehicleDetails: "Vehicle details",
    nationalPrivate: "National ID is visible only to authorized staff.",
    noAccount: "Contact your ANFAC administrator if you need an account.",
    uploading: "Saving…",
    choose: "Choose file",
    searchResults: "Search results",
    statusSummary: "Vehicle status",
    failed: "Something went wrong",
    backupHint: "JSON backup includes private records. Store it securely.",
  },
  so: {
    dashboard: "Guddi Maamul",
    add: "Diiwaangeli Gaari Cusub",
    tracking: "Raadraaca Gaadiidka",
    vehicles: "Dhammaan Gaadiidka",
    logout: "Ka bax",
    total: "Wadarta gaadiidka",
    bajaj: "Bajaaj",
    motorcycle: "Mootooyin",
    taxi: "Taksi",
    minibus: "Basas yaryar",
    bus: "Basas",
    truck: "Gaadiidka xamuulka",
    other: "Kale",
    recent: "Gaadiidkii u dambeeyay",
    quick: "Hawlaha degdegga ah",
    register: "Diiwaangeli gaari",
    track: "Raadi gaari",
    search: "Raadi koodh, taariko, darawal ama telefoon…",
    driver: "Magaca darawalka oo buuxa",
    national: "Lambarka aqoonsiga qaranka",
    plate: "Lambarka taargada",
    phone: "Lambarka taleefanka",
    owner: "Magaca milkiilaha gaariga",
    type: "Nooca gaariga",
    vehiclePhoto: "Sawirka gaariga",
    driverPhoto: "Sawirka darawalka",
    gps: "Goobta GPS",
    getGps: "Adeegso goobtayda",
    date: "Taariikhda diiwaangelinta",
    status: "Xaaladda",
    save: "Kaydi gaariga",
    cancel: "Jooji",
    active: "Firfircoon",
    inactive: "Aan firfircoonayn",
    suspended: "La hakiyey",
    all: "Dhammaan",
    code: "Koodhka raadraaca",
    actions: "Hawlaha",
    view: "Arag",
    edit: "Wax ka beddel",
    delete: "Tirtir",
    print: "Daabac kaarka",
    filterType: "Kala saar nooca",
    from: "Laga bilaabo",
    to: "Ilaa taariikhda",
    notFound: "Gaari lama helin",
    searchTrack: "Geli koodhka, taarikada, magaca darawalka ama telefoonka",
    find: "Raadi gaariga",
    registered: "Gaariga si guul leh ayaa loo diiwaangeliyey!",
    copy: "Nuqul ka samee koodhka",
    another: "Diiwaangeli mid kale",
    back: "Ku noqo gaadiidka",
    noVehicles: "Gaadiid lama helin",
    page: "Bogga",
    of: "ee",
    login: "Gal ANFAC",
    email: "Cinwaanka iimaylka",
    password: "Furaha sirta",
    signIn: "Gal",
    loginHint: "Adeegso koontada ururkaaga si aad u sii waddo.",
    welcome: "Soo dhowow",
    export: "Soo saar CSV",
    backup: "Kaydi nuqul",
    restore: "Soo celi nuqul",
    changeLang: "English",
    registrationCard: "Kaarka diiwaangelinta gaariga",
    publicNote:
      "Goobtani waa tii la diiwaangeliyey markii gaariga la qorayey. Ma aha GPS toos ah.",
    deleteConfirm: "Ma hubtaa inaad si joogto ah u tirtirayso gaarigan?",
    saveChanges: "Kaydi isbeddelka",
    overview: "Dulmar",
    registeredOn: "La diiwaangeliyey",
    location: "Goobta la diiwaangeliyey",
    driverDetails: "Faahfaahinta darawalka",
    vehicleDetails: "Faahfaahinta gaariga",
    nationalPrivate:
      "Aqoonsiga qaranku wuxuu u muuqdaa shaqaalaha la oggolaaday oo keliya.",
    noAccount: "La xiriir maamulka ANFAC haddii aad u baahan tahay koonto.",
    uploading: "Waa la kaydinayaa…",
    choose: "Dooro fayl",
    searchResults: "Natiijooyinka raadinta",
    statusSummary: "Xaaladda gaadiidka",
    failed: "Cil ayaa dhacday",
    backupHint:
      "Nuqulka JSON wuxuu ka kooban yahay xog gaar ah. Si ammaan ah u kaydi.",
  },
};
const types = [
  "BAJAJ",
  "MOTORCYCLE",
  "TAXI",
  "MINIBUS",
  "BUS",
  "TRUCK",
  "OTHER",
];
const typeLabel = {
  BAJAJ: "Bajaj",
  MOTORCYCLE: "Motorcycle",
  TAXI: "Taxi",
  MINIBUS: "Minibus",
  BUS: "Bus",
  TRUCK: "Truck",
  OTHER: "Other",
};
const dateFmt = (v) => (v ? new Date(v).toLocaleDateString() : "—");
function App() {
  const [token, setToken] = useState(localStorage.getItem("anfac_token") || "");
  const [user, setUser] = useState(null);
  const [lang, setLang] = useState(localStorage.getItem("anfac_lang") || "en");
  const [page, setPage] = useState("dashboard");
  const [mobile, setMobile] = useState(false);
  const [toast, setToast] = useState("");
  const [selected, setSelected] = useState(null);
  const [lastCreated, setLastCreated] = useState(null);
  const [cardVehicle, setCardVehicle] = useState(null);
  const t = dict[lang];
  const api = async (url, opts = {}) => {
    const r = await fetch(API + url, {
      ...opts,
      headers: {
        ...(opts.body ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...opts.headers,
      },
    });
    if (!r.ok) {
      let e = {};
      try {
        e = await r.json();
      } catch {}
      throw new Error(e.error || "Request failed");
    }
    if (r.status === 204) return null;
    return r.json();
  };
  useEffect(() => {
    localStorage.setItem("anfac_lang", lang);
  }, [lang]);
  useEffect(() => {
    if (token)
      api("/auth/me")
        .then((x) => setUser(x.user))
        .catch(() => {
          setToken("");
          localStorage.removeItem("anfac_token");
        });
  }, []);
  const notify = (m) => {
    setToast(m);
    setTimeout(() => setToast(""), 3600);
  };
  const login = async (email, password) => {
    const r = await fetch(API + "/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const d = await r.json();
    if (!r.ok) throw new Error(d.error);
    localStorage.setItem("anfac_token", d.token);
    setToken(d.token);
    setUser(d.user);
    setPage(d.user.role === "ADMIN" ? "dashboard" : "add");
  };
  const logout = () => {
    localStorage.removeItem("anfac_token");
    setToken("");
    setUser(null);
    setPage("dashboard");
  };
  if (new URLSearchParams(location.search).has("track"))
    return (
      <PublicTrack
        code={new URLSearchParams(location.search).get("track")}
        lang={lang}
        setLang={setLang}
        t={t}
      />
    );
  if (!token || !user)
    return <Login t={t} lang={lang} setLang={setLang} onLogin={login} />;
  const go = (p) => {
    setPage(p);
    setSelected(null);
    setMobile(false);
  };
  const nav =
    user.role === "ADMIN"
      ? [
          ["dashboard", LayoutDashboard, t.dashboard],
          ["add", Plus, t.add],
          ["tracking", Search, t.tracking],
          ["vehicles", CarFront, t.vehicles],
          ["workers", Users, "Staff"],
        ]
      : [["add", Plus, t.add]];
  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobile ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">A</div>
          <div>
            <b>ANFAC</b>
            <small>Corporation & Transportation</small>
          </div>
          <button className="mobile-close" onClick={() => setMobile(false)}>
            <X size={18} />
          </button>
        </div>
        <div className="side-label">WORKSPACE</div>
        <nav>
          {nav.map(([id, Icon, label]) => (
            <button
              key={id}
              className={
                page === id || (page === "details" && id === "vehicles")
                  ? "nav-item active"
                  : "nav-item"
              }
              onClick={() => go(id)}
            >
              <Icon size={19} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="secure">
            <ShieldCheck size={18} />
            <span>
              <b>Secure workspace</b>
              <small>Authorized access only</small>
            </span>
          </div>
          <button className="nav-item logout" onClick={logout}>
            <LogOut size={18} />
            {t.logout}
          </button>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobile(true)}>
            <Menu />
          </button>
          <div className="crumb">
            ANFAC <span>/</span>{" "}
            {page === "details" ? t.vehicles : t[page] || t.dashboard}
          </div>
          <div className="top-actions">
            <span className="user-chip">
              <span className="avatar">{user.name?.[0] || "A"}</span>
              <span>{user.name}</span>
              <small>{user.role}</small>
            </span>
            <button
              className="lang-btn"
              onClick={() => setLang(lang === "en" ? "so" : "en")}
            >
              <Languages size={17} />
              {t.changeLang}
            </button>
          </div>
        </header>
        <section className="content">
          {user.role === "STAFF" ? (
            page === "success" ? (
              <Success vehicle={lastCreated} t={t} again={() => go("add")} />
            ) : (
              <VehicleForm
                api={api}
                t={t}
                onDone={(v) => {
                  setLastCreated(v);
                  setPage("success");
                }}
              />
            )
          ) : page === "dashboard" ? (
            <Dashboard
              api={api}
              t={t}
              go={go}
              open={(v) => {
                setSelected(v);
                setPage("details");
              }}
            />
          ) : page === "add" ? (
            <VehicleForm
              api={api}
              t={t}
              onDone={(v) => {
                setLastCreated(v);
                setPage("success");
              }}
            />
          ) : page === "tracking" ? (
            <Tracking
              api={api}
              t={t}
              open={(v) => {
                setSelected(v);
                setPage("details");
              }}
            />
          ) : page === "vehicles" ? (
            <Vehicles
              api={api}
              t={t}
              notify={notify}
              go={go}
              print={setCardVehicle}
              open={(v) => {
                setSelected(v);
                setPage("details");
              }}
              edit={(v) => {
                setSelected(v);
                setPage("edit");
              }}
            />
            ) : page === "workers" ? (
  <Workers api={api} notify={notify} />
          ) : page === "details" ? (
            <Details
              api={api}
              t={t}
              vehicle={selected}
              back={() => go("vehicles")}
              edit={() => setPage("edit")}
              print={setCardVehicle}
            />
          ) : page === "edit" ? (
            <VehicleForm
              api={api}
              t={t}
              vehicle={selected}
              onCancel={() => setPage("details")}
              onDone={(v) => {
                setSelected(v);
                setPage("details");
                notify("Vehicle updated successfully");
              }}
            />
          ) : page === "success" ? (
            <Success
              vehicle={lastCreated}
              t={t}
              again={() => go("add")}
              view={() => {
                setSelected(lastCreated);
                setPage("details");
              }}
            />
          ) : null}
        </section>
      </main>
      {toast && <div className="toast">{toast}</div>}
      {cardVehicle && (
        <RegistrationCard
          vehicle={cardVehicle}
          t={t}
          onClose={() => setCardVehicle(null)}
        />
      )}
    </div>
  );
}
function PublicTrack({ code, lang, setLang, t }) {
  const [vehicle, setVehicle] = useState(null),
    [error, setError] = useState("");
  useEffect(() => {
    fetch(API + "/public/track/" + encodeURIComponent(code))
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) throw new Error(d.error);
        setVehicle(d.vehicle);
      })
      .catch((e) => setError(e.message));
  }, [code]);
  return (
    <div className="public-page">
      <header className="public-head">
        <div className="login-brand">
          <div className="brand-mark">A</div>
          <div>
            <b>ANFAC</b>
            <small>Corporation & Transportation</small>
          </div>
        </div>
        <button
          className="lang-btn"
          onClick={() => setLang(lang === "en" ? "so" : "en")}
        >
          <Languages size={16} />
          {t.changeLang}
        </button>
      </header>
      {error ? (
        <div className="public-card">
          <h1>{t.notFound}</h1>
          <p>{error}</p>
        </div>
      ) : !vehicle ? (
        <div className="public-card">Loading…</div>
      ) : (
        <div className="public-card">
          <div className="eyebrow">OFFICIAL VEHICLE RECORD</div>
          <h1>{vehicle.trackingCode}</h1>
          <div className="public-status">
            <Status status={vehicle.status} t={t} />
          </div>
          <div className="detail-pairs">
            <Pair label={t.plate} value={vehicle.plateNumber} />
            <Pair label={t.driver} value={vehicle.driverFullName} />
            <Pair label={t.type} value={typeLabel[vehicle.type]} />
            <Pair label={t.phone} value={vehicle.phoneNumber} />
            <Pair label={t.owner} value={vehicle.ownerName} />
            <Pair label={t.date} value={dateFmt(vehicle.registeredAt)} />
            <Pair label={t.location} value={vehicle.gpsLabel || "—"} />
          </div>
          <p className="hint">{t.publicNote}</p>
        </div>
      )}
    </div>
  );
}
function Login({ t, lang, setLang, onLogin }) {
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <div className="brand-mark">A</div>
          <div>
            <b>ANFAC</b>
            <small>Corporation & Transportation</small>
          </div>
        </div>
        <div className="login-icon">
          <LockKeyhole size={25} />
        </div>
        <h1>{t.login}</h1>
        <p>{t.loginHint}</p>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setError("");
            try {
              await onLogin(email, password);
            } catch (x) {
              setError(x.message);
            } finally {
              setBusy(false);
            }
          }}
        >
          <label>
            {t.email}
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
            />
          </label>
          <label>
            {t.password}
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••"
            />
          </label>
          {error && <div className="error-box">{error}</div>}
          <button className="primary full" disabled={busy}>
            {busy ? "Signing in…" : t.signIn}
          </button>
        </form>
        <small className="login-foot">{t.noAccount}</small>
        <button
          className="lang-btn login-lang"
          onClick={() => setLang(lang === "en" ? "so" : "en")}
        >
          <Languages size={16} />
          {t.changeLang}
        </button>
      </div>
    </div>
  );
}
function Dashboard({ api, t, go, open }) {
  const [data, setData] = useState(null),
    [err, setErr] = useState("");
  useEffect(() => {
    api("/dashboard")
      .then(setData)
      .catch((e) => setErr(e.message));
  }, []);
  const cards = [
    ["total", "total", data?.total || 0, CarFront],
    ["bajaj", "BAJAJ", data?.counts?.BAJAJ || 0, CarFront],
    ["motorcycle", "MOTORCYCLE", data?.counts?.MOTORCYCLE || 0, Bike],
    ["taxi", "TAXI", data?.counts?.TAXI || 0, CarFront],
    ["minibus", "MINIBUS", data?.counts?.MINIBUS || 0, Bus],
    ["bus", "BUS", data?.counts?.BUS || 0, Bus],
    ["truck", "TRUCK", data?.counts?.TRUCK || 0, Truck],
    ["other", "OTHER", data?.counts?.OTHER || 0, CarFront],
  ];
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">ANFAC MANAGEMENT</div>
          <h1>{t.dashboard}</h1>
          <p>Monitor registrations and manage your transportation records.</p>
        </div>
        <button className="primary" onClick={() => go("add")}>
          <Plus size={18} />
          {t.register}
        </button>
      </div>
      {err && <div className="error-box">{err}</div>}
      <div className="stats-grid">
        {cards.map(([label, key, value, Icon], i) => (
          <div className={`stat-card ${i === 0 ? "featured" : ""}`} key={label}>
            <div className="stat-top">
              <span>{t[label]}</span>
              <span className="stat-icon">
                <Icon size={18} />
              </span>
            </div>
            <strong>{value}</strong>
            <small>
              {i === 0
                ? "Across all registered categories"
                : `${t.status}: ${data?.statusCounts?.ACTIVE || 0} ${t.active.toLowerCase()}`}
            </small>
          </div>
        ))}
      </div>
      <div className="status-summary">
        <div>
          <small>{t.statusSummary}</small>
          <span>
            <i className="dot active-dot" />
            {t.active}
          </span>
          <b>{data?.statusCounts?.ACTIVE || 0}</b>
        </div>
        <div>
          <small>{t.statusSummary}</small>
          <span>
            <i className="dot inactive-dot" />
            {t.inactive}
          </span>
          <b>{data?.statusCounts?.INACTIVE || 0}</b>
        </div>
        <div>
          <small>{t.statusSummary}</small>
          <span>
            <i className="dot suspended-dot" />
            {t.suspended}
          </span>
          <b>{data?.statusCounts?.SUSPENDED || 0}</b>
        </div>
      </div>
      <div className="quick-grid">
        <button className="quick-card" onClick={() => go("add")}>
          <span className="quick-icon">
            <Plus />
          </span>
          <span>
            <b>{t.register}</b>
            <small>Create a new vehicle record</small>
          </span>
          <ChevronRight />
        </button>
        <button className="quick-card" onClick={() => go("tracking")}>
          <span className="quick-icon alt">
            <Search />
          </span>
          <span>
            <b>{t.track}</b>
            <small>Find a vehicle using its details</small>
          </span>
          <ChevronRight />
        </button>
      </div>
      <div className="panel">
        <div className="panel-head">
          <div>
            <h2>{t.recent}</h2>
            <p>Latest vehicles added to the ANFAC registry</p>
          </div>
          <button className="text-btn" onClick={() => go("vehicles")}>
            {t.vehicles}
            <ChevronRight size={16} />
          </button>
        </div>
        <VehicleTable rows={data?.recent || []} t={t} open={open} />
      </div>
    </>
  );
}
function VehicleTable({ rows, t, open }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>{t.code}</th>
            <th>{t.plate}</th>
            <th>{t.driver}</th>
            <th>{t.type}</th>
            <th>{t.date}</th>
            <th>{t.status}</th>
            <th>{t.actions}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((v) => (
            <tr key={v.id}>
              <td>
                <code>{v.trackingCode}</code>
              </td>
              <td>
                <b>{v.plateNumber}</b>
              </td>
              <td>{v.driverFullName}</td>
              <td>{typeLabel[v.type]}</td>
              <td>{dateFmt(v.registeredAt)}</td>
              <td>
                <Status status={v.status} t={t} />
              </td>
              <td>
                <button
                  className="icon-btn"
                  title={t.view}
                  onClick={() => open(v)}
                >
                  <Eye size={17} />
                </button>
              </td>
            </tr>
          ))}
          {!rows.length && (
            <tr>
              <td colSpan="7" className="empty">
                {t.noVehicles}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
function Status({ status, t }) {
  return (
    <span className={`status ${status?.toLowerCase()}`}>
      {t[status?.toLowerCase()] || status}
    </span>
  );
}
function VehicleForm({ api, t, vehicle, onDone, onCancel }) {
  const [form, setForm] = useState({
  driverFullName: "",
  nationalIdNumber: "",
  plateNumber: "",
  phoneNumber: "",
  ownerName: "",
  homeQabale: "",
  houseOwnership: "",
  type: "BAJAJ",
    vehiclePhotoUrl: "",
    driverPhotoUrl: "",
    gpsLatitude: "",
    gpsLongitude: "",
    gpsLabel: "",
    registeredAt: new Date().toISOString().slice(0, 10),
    ...(vehicle || {}),
  });
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  useEffect(() => {
    if (vehicle?.id)
      api("/vehicles/" + vehicle.id)
        .then((d) =>
          setForm((f) => ({
            ...f,
            ...d.vehicle,
            registeredAt: new Date(d.vehicle.registeredAt)
              .toISOString()
              .slice(0, 10),
          })),
        )
        .catch((e) => setError(e.message));
  }, [vehicle?.id]);
  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const photo = async (k, file) => {
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setError("Image must be smaller than 3 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => update(k, reader.result);
    reader.readAsDataURL(file);
  };
  const gps = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not available.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (p) =>
        setForm((f) => ({
          ...f,
          gpsLatitude: p.coords.latitude,
          gpsLongitude: p.coords.longitude,
          gpsLabel: `${p.coords.latitude.toFixed(6)}, ${p.coords.longitude.toFixed(6)}`,
        })),
      () => setError("Location permission was not granted."),
    );
  };
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">VEHICLE REGISTRY</div>
          <h1>{vehicle ? t.edit : t.add}</h1>
          <p>
            {vehicle
              ? "Update the vehicle record. Its tracking code will remain unchanged."
              : "Enter the driver and vehicle information to create a permanent registry record."}
          </p>
        </div>
        {onCancel && (
          <button className="secondary" onClick={onCancel}>
            <ArrowLeft size={17} />
            {t.cancel}
          </button>
        )}
      </div>
      <form
        className="form-panel"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setError("");
          try {
            const d = await api(
              vehicle ? `/vehicles/${vehicle.id}` : "/vehicles",
              { method: vehicle ? "PUT" : "POST", body: JSON.stringify(form) },
            );
            onDone(d.vehicle);
          } catch (x) {
            setError(x.message);
          } finally {
            setBusy(false);
          }
        }}
      >
        <div className="form-section">
          <h3>{t.driverDetails}</h3>
          <div className="form-grid">
            <Field
              label={t.driver}
              value={form.driverFullName}
              onChange={(v) => update("driverFullName", v)}
              required
            />
            <Field
              label={t.national}
              value={form.nationalIdNumber}
              onChange={(v) => update("nationalIdNumber", v)}
              required
            />
            <Field
              label={t.phone}
              value={form.phoneNumber}
              onChange={(v) => update("phoneNumber", v)}
              required
            />
            <Field
              label={t.owner}
              value={form.ownerName}
              onChange={(v) => update("ownerName", v)}
              required
            />
            <Field
  label="Home Qabale"
  value={form.homeQabale}
  onChange={(v) => update("homeQabale", v)}
/>
<label className="field">
  <span>House Ownership</span>
  <select
    value={form.houseOwnership}
    onChange={(e) => update("houseOwnership", e.target.value)}
  >
    <option value="">Select ownership</option>
    <option value="OWNED">Owned</option>
    <option value="RENTED">Rented</option>
  </select>
</label>
          </div>
          <div className="privacy-note">
            <ShieldCheck size={16} />
            {t.nationalPrivate}
          </div>
        </div>
        <div className="form-section">
          <h3>{t.vehicleDetails}</h3>
          <div className="form-grid">
            <Field
              label={t.plate}
              value={form.plateNumber}
              onChange={(v) => update("plateNumber", v.toUpperCase())}
              required
            />
            <label className="field">
              <span>{t.type} *</span>
              <select
                value={form.type}
                onChange={(e) => update("type", e.target.value)}
              >
                {types.map((x) => (
                  <option key={x} value={x}>
                    {typeLabel[x]}
                  </option>
                ))}
              </select>
            </label>
            <Field
              label={t.date}
              type="date"
              value={String(form.registeredAt).slice(0, 10)}
              onChange={(v) => update("registeredAt", v)}
              required
            />
           {userIsAdmin() && (
  <label className="field">
    <span>{t.status}</span>
    <select
      value={form.status || 'ACTIVE'}
      onChange={e => update('status', e.target.value)}
    >
      <option value="ACTIVE">{t.active}</option>
      <option value="INACTIVE">{t.inactive}</option>
      <option value="SUSPENDED">{t.suspended}</option>
    </select>
  </label>
)}
          </div>
        </div>
        <div className="form-section">
          <h3>Photos & location</h3>
          <div className="form-grid">
            <PhotoField
              label={t.vehiclePhoto}
              value={form.vehiclePhotoUrl}
              onChange={(f) => photo("vehiclePhotoUrl", f)}
            />
            <PhotoField
              label={t.driverPhoto}
              value={form.driverPhotoUrl}
              onChange={(f) => photo("driverPhotoUrl", f)}
            />
            <Field
              label="GPS latitude"
              value={form.gpsLatitude ?? ""}
              onChange={(v) => update("gpsLatitude", v)}
            />
            <Field
              label="GPS longitude"
              value={form.gpsLongitude ?? ""}
              onChange={(v) => update("gpsLongitude", v)}
            />
            <Field
              label="Location description"
              value={form.gpsLabel || ""}
              onChange={(v) => update("gpsLabel", v)}
            />
          </div>
          <button type="button" className="secondary gps-btn" onClick={gps}>
            <MapPin size={16} />
            {t.getGps}
          </button>
          <p className="hint">{t.publicNote}</p>
        </div>
        {error && <div className="error-box">{error}</div>}
        <div className="form-footer">
          <button
            type="button"
            className="secondary"
            onClick={onCancel || (() => {})}
          >
            {t.cancel}
          </button>
          <button className="primary" disabled={busy}>
            {busy ? t.uploading : vehicle ? t.saveChanges : t.save}
          </button>
        </div>
      </form>
    </>
  );
}
function Field({ label, value, onChange, type = "text", required = false }) {
  return (
    <label className="field">
      <span>
        {label}
        {required ? " *" : ""}
      </span>
      <input
        type={type}
        value={value ?? ""}
        required={required}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
function PhotoField({ label, value, onChange }) {
  return (
    <label className="field">
      <span>{label}</span>
      <div className="photo-input">
        {value && <img src={value} alt="preview" />}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => onChange(e.target.files?.[0])}
        />
      </div>
    </label>
  );
}
function Tracking({ api, t, open }) {
  const [q, setQ] = useState(""),
    [result, setResult] = useState(null),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const search = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const d = await api("/vehicles?q=" + encodeURIComponent(q) + "&limit=30");
      if (!d.items.length) throw new Error(t.notFound);
      setResult(d.items);
    } catch (x) {
      setError(x.message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">ANFAC LOOKUP</div>
          <h1>{t.tracking}</h1>
          <p>
            Look up a vehicle using its tracking code or registration details.
          </p>
        </div>
      </div>
      <form className="tracking-search" onSubmit={search}>
        <Search size={21} />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.searchTrack}
          required
        />
        <button className="primary" disabled={busy}>
          {busy ? "…" : t.find}
        </button>
      </form>
      {error && <div className="error-box">{error}</div>}
      {result && (
        <div className="panel">
          <div className="panel-head">
            <div>
              <h2>{t.searchResults}</h2>
              <p>{result.length} record(s)</p>
            </div>
          </div>
          <VehicleTable rows={result} t={t} open={open} />
        </div>
      )}
    </>
  );
}
function Vehicles({ api, t, notify, go, open, edit, print }) {
  const [data, setData] = useState({ items: [], total: 0, pages: 1, page: 1 }),
    [q, setQ] = useState(""),
    [type, setType] = useState("ALL"),
    [status, setStatus] = useState("ALL"),
    [from, setFrom] = useState(""),
    [to, setTo] = useState(""),
    [page, setPage] = useState(1),
    [sort, setSort] = useState("registeredAt"),
    [order, setOrder] = useState("desc"),
    [busy, setBusy] = useState(false);
  const load = () => {
    setBusy(true);
    const p = new URLSearchParams({
      q,
      type,
      status,
      from,
      to,
      page,
      limit: 10,
      sort,
      order,
    });
    api("/vehicles?" + p)
      .then(setData)
      .catch((e) => notify(e.message))
      .finally(() => setBusy(false));
  };
  useEffect(() => {
    load();
  }, [q, type, status, from, to, page, sort, order]);
  const del = async (v) => {
    if (!confirm(t.deleteConfirm)) return;
    try {
      await api("/vehicles/" + v.id, { method: "DELETE" });
      notify("Vehicle deleted");
      load();
    } catch (e) {
      notify(e.message);
    }
  };
  const exportFile = async () => {
    const r = await fetch(API + "/export/csv", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("anfac_token")}`,
      },
    });
    if (!r.ok) {
      notify("Export failed");
      return;
    }
    downloadBlob(await r.blob(), "anfac-vehicles.csv");
  };
  const backup = async () => {
    const r = await fetch(API + "/export/backup", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("anfac_token")}`,
      },
    });
    if (!r.ok) {
      notify("Backup failed");
      return;
    }
    downloadBlob(await r.blob(), "anfac-backup.json");
  };
  const restore = async (file) => {
    try {
      const d = JSON.parse(await file.text());
      const r = await api("/export/restore", {
        method: "POST",
        body: JSON.stringify(d),
      });
      notify(`${r.message} ${r.restored} restored, ${r.skipped} skipped.`);
      load();
    } catch (e) {
      notify(e.message);
    }
  };
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">REGISTRY</div>
          <h1>{t.vehicles}</h1>
          <p>Search, filter and manage all registered vehicle records.</p>
        </div>
        <button className="primary" onClick={() => go("add")}>
          <Plus size={17} />
          {t.register}
        </button>
      </div>
      <div className="toolbar">
        <div className="search-box">
          <Search size={17} />
          <input
            value={q}
            onChange={(e) => {
              setPage(1);
              setQ(e.target.value);
            }}
            placeholder={t.search}
          />
        </div>
        <select
          value={type}
          onChange={(e) => {
            setPage(1);
            setType(e.target.value);
          }}
        >
          <option value="ALL">
            {t.filterType}: {t.all}
          </option>
          {types.map((x) => (
            <option key={x} value={x}>
              {typeLabel[x]}
            </option>
          ))}
        </select>
        <select
          value={status}
          onChange={(e) => {
            setPage(1);
            setStatus(e.target.value);
          }}
        >
          <option value="ALL">
            {t.status}: {t.all}
          </option>
          {["ACTIVE", "INACTIVE", "SUSPENDED"].map((x) => (
            <option key={x} value={x}>
              {t[x.toLowerCase()]}
            </option>
          ))}
        </select>
        <input
          aria-label={t.from}
          type="date"
          value={from}
          onChange={(e) => {
            setPage(1);
            setFrom(e.target.value);
          }}
        />
        <input
          aria-label={t.to}
          type="date"
          value={to}
          onChange={(e) => {
            setPage(1);
            setTo(e.target.value);
          }}
        />
      </div>
      <div className="export-row">
        <button className="secondary small" onClick={exportFile}>
          <FileSpreadsheet size={16} />
          {t.export}
        </button>
        {userIsAdmin() && (
          <>
            <button className="secondary small" onClick={backup}>
              <Download size={16} />
              {t.backup}
            </button>
            <label className="secondary small upload-label">
              <Upload size={16} />
              {t.restore}
              <input
                type="file"
                accept="application/json"
                onChange={(e) =>
                  e.target.files[0] && restore(e.target.files[0])
                }
              />
            </label>
          </>
        )}
      </div>
      <div className="panel">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th
                  onClick={() => {
                    setSort("trackingCode");
                    setOrder(order === "asc" ? "desc" : "asc");
                  }}
                >
                  {t.code} ↕
                </th>
                <th
                  onClick={() => {
                    setSort("plateNumber");
                    setOrder(order === "asc" ? "desc" : "asc");
                  }}
                >
                  {t.plate} ↕
                </th>
                <th
                  onClick={() => {
                    setSort("driverFullName");
                    setOrder(order === "asc" ? "desc" : "asc");
                  }}
                >
                  {t.driver} ↕
                </th>
                <th>{t.phone}</th>
                <th
                  onClick={() => {
                    setSort("type");
                    setOrder(order === "asc" ? "desc" : "asc");
                  }}
                >
                  {t.type} ↕
                </th>
                <th
                  onClick={() => {
                    setSort("registeredAt");
                    setOrder(order === "asc" ? "desc" : "asc");
                  }}
                >
                  {t.date} ↕
                </th>
                <th
                  onClick={() => {
                    setSort("status");
                    setOrder(order === "asc" ? "desc" : "asc");
                  }}
                >
                  {t.status} ↕
                </th>
                <th>{t.actions}</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((v) => (
                <tr key={v.id}>
                  <td>
                    <code>{v.trackingCode}</code>
                  </td>
                  <td>
                    <b>{v.plateNumber}</b>
                  </td>
                  <td>{v.driverFullName}</td>
                  <td>{v.phoneNumber}</td>
                  <td>{typeLabel[v.type]}</td>
                  <td>{dateFmt(v.registeredAt)}</td>
                  <td>
                    <Status status={v.status} t={t} />
                  </td>
                  <td className="action-cell">
                    <button
                      className="icon-btn"
                      title={t.view}
                      onClick={() => open(v)}
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      className="icon-btn"
                      title={t.edit}
                      onClick={() => edit(v)}
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      className="icon-btn"
                      title={t.print}
                      onClick={() => print(v)}
                    >
                      <Printer size={16} />
                    </button>
                    {userIsAdmin() && (
                      <button
                        className="icon-btn danger"
                        title={t.delete}
                        onClick={() => del(v)}
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {!data.items.length && (
                <tr>
                  <td colSpan="8" className="empty">
                    {busy ? "Loading…" : t.noVehicles}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="pagination">
          <span>
            {data.total} records · {t.page} {data.page} {t.of} {data.pages}
          </span>
          <div>
            <button
              className="icon-btn"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              <ChevronLeft />
            </button>
            <button
              className="icon-btn"
              disabled={page >= data.pages}
              onClick={() => setPage((p) => p + 1)}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
function userIsAdmin() {
  try {
    const p =
      (localStorage.getItem("anfac_token") || "").split(".")[1] || "e30";
    return (
      JSON.parse(atob(p.replace(/-/g, "+").replace(/_/g, "/"))).role === "ADMIN"
    );
  } catch {
    return false;
  }
}
function downloadBlob(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}
function Details({ api, t, vehicle, back, edit, print }) {
  const [v, setV] = useState(vehicle);
  useEffect(() => {
    if (vehicle) api("/vehicles/" + vehicle.id).then((d) => setV(d.vehicle));
  }, [vehicle?.id]);
  if (!v) return null;
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">VEHICLE RECORD</div>
          <h1>{v.trackingCode}</h1>
          <p>
            {v.plateNumber} · {typeLabel[v.type]}
          </p>
        </div>
        <div className="heading-actions">
          <button className="secondary" onClick={back}>
            <ArrowLeft size={16} />
            {t.back}
          </button>
          <button className="secondary" onClick={() => print(v)}>
            <Printer size={16} />
            {t.print}
          </button>
          <button className="primary" onClick={edit}>
            <Pencil size={16} />
            {t.edit}
          </button>
        </div>
      </div>
      <div className="details-grid">
        <div className="panel detail-main">
          <div className="detail-hero">
            <div>
              <span className="eyebrow">{t.status}</span>
              <Status status={v.status} t={t} />
              <h2>{v.driverFullName}</h2>
              <p>{v.trackingCode}</p>
            </div>
            <div className="qr-box">
              <QRCodeSVG
                value={`${location.origin}/?track=${encodeURIComponent(v.trackingCode)}`}
                size={112}
              />
              <small>Scan to verify</small>
            </div>
          </div>
          <div className="detail-pairs">
            <Pair label={t.plate} value={v.plateNumber} />
            <Pair label={t.type} value={typeLabel[v.type]} />
            <Pair label={t.phone} value={v.phoneNumber} />
            <Pair label={t.owner} value={v.ownerName} />
            <Pair label={t.date} value={dateFmt(v.registeredAt)} />
            <Pair label={t.national} value={v.nationalIdNumber || "••••••••"} />
            <Pair label="GPS latitude" value={v.gpsLatitude ?? "—"} />
            <Pair label="GPS longitude" value={v.gpsLongitude ?? "—"} />
            <Pair label={t.location} value={v.gpsLabel || "—"} />
          </div>
          <p className="hint">{t.publicNote}</p>
        </div>
        <div className="panel photo-panel">
          <h3>{t.vehiclePhoto}</h3>
          {v.vehiclePhotoUrl ? (
            <img src={v.vehiclePhotoUrl} alt="Vehicle" />
          ) : (
            <div className="photo-placeholder">
              <CarFront />
            </div>
          )}
          <h3>{t.driverPhoto}</h3>
          {v.driverPhotoUrl ? (
            <img src={v.driverPhotoUrl} alt="Driver" />
          ) : (
            <div className="photo-placeholder">
              <Users />
            </div>
          )}
          <button className="secondary full" onClick={() => window.print()}>
            <Printer size={16} />
            {t.print}
          </button>
        </div>
      </div>
    </>
  );
}
function Pair({ label, value }) {
  return (
    <div className="pair">
      <small>{label}</small>
      <b>{value || "—"}</b>
    </div>
  );
}
function RegistrationCard({ vehicle: v, t, onClose }) {
  return (
    <div className="card-overlay">
      <div className="card-tools">
        <button className="secondary" onClick={onClose}>
          {t.cancel}
        </button>
        <button className="primary" onClick={() => window.print()}>
          <Printer size={16} />
          {t.print}
        </button>
      </div>
      <article className="registration-card">
        <header>
          <div className="brand-mark">A</div>
          <div>
            <h2>ANFAC</h2>
            <small>Anfac Corporation and Transportation</small>
            <b>VEHICLE REGISTRATION CARD</b>
          </div>
          <QRCodeSVG
            value={`${location.origin}/?track=${encodeURIComponent(v.trackingCode)}`}
            size={92}
          />
        </header>
        <div className="reg-code">
          <small>{t.code}</small>
          <strong>{v.trackingCode}</strong>
          <span className={`status ${v.status.toLowerCase()}`}>
            {t[v.status.toLowerCase()]}
          </span>
        </div>
        <div className="reg-body">
          <div className="reg-photos">
            <div>
              {v.driverPhotoUrl ? (
                <img src={v.driverPhotoUrl} />
              ) : (
                <div className="photo-placeholder">
                  <Users />
                </div>
              )}
              <small>{t.driverPhoto}</small>
            </div>
            <div>
              {v.vehiclePhotoUrl ? (
                <img src={v.vehiclePhotoUrl} />
              ) : (
                <div className="photo-placeholder">
                  <CarFront />
                </div>
              )}
              <small>{t.vehiclePhoto}</small>
            </div>
          </div>
          <div className="reg-fields">
            <Pair label={t.plate} value={v.plateNumber} />
            <Pair label={t.driver} value={v.driverFullName} />
            <Pair label={t.type} value={typeLabel[v.type]} />
            <Pair label={t.phone} value={v.phoneNumber} />
            <Pair label={t.date} value={dateFmt(v.registeredAt)} />
            <Pair label={t.owner} value={v.ownerName} />
          </div>
        </div>
        <footer>
          ANFAC · Official Vehicle Registry · Scan QR code to verify this record
        </footer>
      </article>
    </div>
  );
}
function Success({ vehicle, t, again, view }) {
  if (!vehicle) return null;
  return (
    <div className="success-wrap">
      <div className="success-card">
        <div className="success-check">✓</div>
        <div className="eyebrow">ANFAC REGISTRY</div>
        <h1>{t.registered}</h1>
        <p>Your vehicle has been added to the registry.</p>
        <div className="success-code">
          <small>{t.code}</small>
          <strong>{vehicle.trackingCode}</strong>
          <button
            className="icon-btn"
            onClick={() => navigator.clipboard.writeText(vehicle.trackingCode)}
          >
            <Copy size={18} />
          </button>
        </div>
        <div className="success-info">
          <Pair label={t.plate} value={vehicle.plateNumber} />
          <Pair label={t.driver} value={vehicle.driverFullName} />
          <Pair label={t.type} value={typeLabel[vehicle.type]} />
        </div>
        <div className="success-actions">
          {view && (
  <button className="primary" onClick={view}>
    <Eye size={17} />
    {t.view}
  </button>
)}
          <button className="secondary" onClick={() => window.print()}>
            <Printer size={17} />
            {t.print}
          </button>
          <button className="secondary" onClick={again}>
            <Plus size={17} />
            {t.another}
          </button>
        </div>
      </div>
    </div>
  );
}

function Workers({ api, notify }) {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function loadWorkers() {
    try {
      setLoading(true);
      setError("");

      const data = await api("/users/workers");
      setWorkers(data.workers);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadWorkers();
  }, []);
  async function createWorker(e) {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      await api("/users/workers", {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      });

      setName("");
      setEmail("");
      setPassword("");

      notify("Staff account created successfully.");
      await loadWorkers();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function toggleWorker(worker) {
    try {
      setError("");

      await api(`/users/workers/${worker.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ active: !worker.active }),
      });

      notify(
        worker.active
          ? "Staff account deactivated."
          : "Staff account activated."
      );

      await loadWorkers();
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <div>
      <div className="page-heading">
        <div>
          <div className="eyebrow">ANFAC MANAGEMENT</div>
          <h1>Staff Accounts</h1>
          <p>Create and manage staff accounts.</p>
        </div>
      </div>

      {error && <div className="error-box">{error}</div>}

      <div className="form-panel" style={{ marginBottom: 20 }}>
        <div className="panel-head">
          <div>
            <h2>Create Staff</h2>
            <p>Add a new staff member to ANFAC.</p>
          </div>
        </div>

        <form onSubmit={createWorker}>
          <div className="form-grid">
            <label className="field">
              Full Name
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Staff full name"
                required
              />
            </label>

            <label className="field">
              Email Address
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="staff@example.com"
                required
              />
            </label>

            <label className="field">
              Temporary Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 12 characters"
                minLength={12}
                required
              />
            </label>
          </div>

          <div className="form-footer" style={{ marginTop: 20 }}>
            <button className="primary" disabled={saving}>
              {saving ? "Creating..." : "Create Staff"}
            </button>
          </div>
        </form>
      </div>
      <div className="panel">
        <div className="panel-head">
          <div>
            <h2>Registered Staff</h2>
            <p>Manage existing staff accounts.</p>
          </div>

          <button className="secondary small" onClick={loadWorkers}>
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="empty">Loading staff...</div>
        ) : workers.length === 0 ? (
          <div className="empty">No staff accounts found.</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {workers.map((worker) => (
                  <tr key={worker.id}>
                    <td><b>{worker.name}</b></td>
                    <td>{worker.email}</td>
                    <td>
                      <span className={`status ${worker.active ? "active" : "inactive"}`}>
                        {worker.active ? "Active" : "Disabled"}
                      </span>
                    </td>
                    <td>
                      {new Date(worker.createdAt).toLocaleDateString()}
                    </td>
                    <td>
                      <button
                        className={worker.active ? "secondary small" : "primary small"}
                        onClick={() => toggleWorker(worker)}
                      >
                        {worker.active ? "Deactivate" : "Activate"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
  }
export default App;
