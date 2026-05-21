import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import { Search, Menu, X, Phone, Mail, MapPin, Gauge, Calendar, Fuel, ShieldCheck, Star, ArrowRight, Camera, ThumbsUp, Car, Wrench, BadgeDollarSign } from "lucide-react";
import "./style.css";

const inventory = [
  { id: 1, year: 1998, make: "Toyota", model: "Chaser Tourer V", price: "$28,900", miles: "74k mi", drivetrain: "RWD", trans: "Manual", tag: "Fresh Import", image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=1400&auto=format&fit=crop" },
  { id: 2, year: 1996, make: "Nissan", model: "Stagea RS Four", price: "$19,500", miles: "91k mi", drivetrain: "AWD", trans: "Auto", tag: "JDM Wagon", image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?q=80&w=1400&auto=format&fit=crop" },
  { id: 3, year: 1994, make: "Honda", model: "Acty Kei Truck", price: "$8,900", miles: "52k mi", drivetrain: "RWD", trans: "Manual", tag: "Kei Truck", image: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?q=80&w=1400&auto=format&fit=crop" },
];

const services = [
  { icon: <Car />, title: "Specialty Inventory", text: "Hand-picked imports, enthusiast cars, kei trucks, wagons, and unique builds you do not see on every lot." },
  { icon: <ShieldCheck />, title: "Transparent Sales", text: "Clear photos, honest descriptions, title status, known flaws, and simple buying support from first message to keys." },
  { icon: <Wrench />, title: "Pre-Sale Prep", text: "Detailing, basic mechanical checks, road testing, and documentation so buyers know what they are looking at." },
  { icon: <BadgeDollarSign />, title: "Trade-Ins & Consignment", text: "Have a clean enthusiast car, JDM import, or project with a story? Reach out and let us know what you have." },
];

function Header() {
  const [open, setOpen] = useState(false);
  const links = ["Inventory", "About", "Services", "Contact"];
  return <header className="header"><div className="nav"><a href="#top" className="brand"><div className="logo-box">13</div><div><div className="brand-main">Lucky 13</div><div className="brand-sub">Motorsports LLC</div></div></a><nav className="desktop-nav">{links.map(link => <a key={link} href={`#${link.toLowerCase()}`}>{link}</a>)}<a href="#contact" className="nav-btn">Get In Touch</a></nav><button className="menu-btn" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div>{open && <div className="mobile-nav">{links.map(link => <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>)}</div>}</header>;
}

function Hero() {
  return <section id="top" className="hero"><div className="glow red"></div><div className="glow purple"></div><div className="hero-grid"><motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="hero-copy"><div className="pill"><Star /> Enthusiast cars. Imports. Weird stuff done right.</div><h1>Specialty cars with personality.</h1><p>Lucky 13 Motorsports LLC is built for drivers who want something more interesting than normal. Browse unique inventory, ask questions, and find your next weekend car, import, kei truck, or clean enthusiast build.</p><div className="hero-actions"><a href="#inventory" className="primary">View Inventory <ArrowRight /></a><a href="#contact" className="secondary">Sell Or Trade Your Car</a></div></motion.div><motion.div initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.7,delay:.15}} className="hero-card"><img src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop" alt="Performance car at night" /><div className="stats"><div><b>JDM</b><span>Imports</span></div><div><b>Kei</b><span>Trucks</span></div><div><b>Clean</b><span>Titles</span></div></div></motion.div></div></section>;
}

function Inventory() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => inventory.filter(car => `${car.year} ${car.make} ${car.model} ${car.tag}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return <section id="inventory" className="section light"><div className="container"><div className="section-head"><div><p className="eyebrow">Available Now</p><h2>Featured Inventory</h2></div><div className="search"><Search /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search inventory..." /></div></div><div className="inventory-grid">{filtered.map(car => <article className="car-card" key={car.id}><div className="car-image"><img src={car.image} alt={`${car.year} ${car.make} ${car.model}`} /><span>{car.tag}</span></div><div className="car-info"><small>{car.year} {car.make}</small><h3>{car.model}</h3><div className="price">{car.price}</div><div className="specs"><div><Gauge />{car.miles}</div><div><Fuel />{car.drivetrain}</div><div><Calendar />{car.trans}</div></div><a href="#contact" className="card-btn">Ask About This Car</a></div></article>)}</div></div></section>;
}

function About() { return <section id="about" className="section white"><div className="container about-grid"><div><p className="eyebrow">About The Dealership</p><h2>Built by car people, for car people.</h2><p>Lucky 13 Motorsports LLC focuses on interesting vehicles with enthusiast appeal. The goal is simple: make buying a specialty car feel straightforward, transparent, and fun.</p><p>Whether you are after a clean driver, a JDM import, a kei truck, or something unusual, we help you understand the car before you buy it.</p></div><div className="feature-grid">{["Honest listings", "Clean presentation", "Fast communication", "Nationwide buyers"].map(item => <div className="feature" key={item}><ShieldCheck /><h3>{item}</h3></div>)}</div></div></section>; }

function Services() { return <section id="services" className="section dark"><div className="container"><p className="eyebrow">What We Do</p><h2>Buying, selling, and sourcing specialty cars.</h2><div className="services-grid">{services.map(service => <div className="service" key={service.title}><div className="icon">{service.icon}</div><h3>{service.title}</h3><p>{service.text}</p></div>)}</div></div></section>; }

function Contact() { return <section id="contact" className="section light"><div className="container contact-grid"><div className="contact-card"><p className="eyebrow">Contact</p><h2>Ready to talk cars?</h2><p>Send a message about inventory, trades, consignment, or sourcing. Replace the placeholder details below with your real phone, email, and location.</p><div className="contact-list"><div><Phone /> <span>(555) 013-1313</span></div><div><Mail /> <span>sales@lucky13motorsportsllc.com</span></div><div><MapPin /> <span>By appointment only</span></div></div><div className="socials"><a href="#"><Camera /></a><a href="#"><ThumbsUp /></a></div></div><form className="lead-form"><input placeholder="Your name" /><input placeholder="Phone or email" /><input className="wide" placeholder="Vehicle you are interested in" /><textarea className="wide" placeholder="Tell us what you are looking for..."></textarea><button type="button">Send Message <ArrowRight /></button><p>This is a front-end demo form. Connect it to Formspree, Netlify Forms, or your CRM before going live.</p></form></div></section>; }

function Footer() { return <footer><div className="container footer-inner"><div>© {new Date().getFullYear()} Lucky 13 Motorsports LLC. All rights reserved.</div><div>Specialty vehicle sales • Imports • Enthusiast cars</div></div></footer>; }

function App() { return <main><Header /><Hero /><Inventory /><About /><Services /><Contact /><Footer /></main>; }

createRoot(document.getElementById("root")).render(<App />);
