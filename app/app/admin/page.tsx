 "use client";
import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Admin() {
 const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [msg,setMsg]=useState("");
 async function login(e:React.FormEvent){e.preventDefault(); if(!supabase){setMsg("Falta configurar la conexión con Supabase en las variables de entorno.");return;} const {error}=await supabase.auth.signInWithPassword({email,password}); setMsg(error?error.message:"Sesión iniciada. La gestión de contenidos se habilitará al completar la conexión.");}
 return <main className="admin"><a href="/" className="back">← Volver a DIOPEDIA</a><div className="loginbox"><div className="eyebrow">ÁREA PRIVADA</div><h1>Administración</h1><p>Accede con el usuario administrador de DIOPEDIA.</p><form onSubmit={login}><label>Correo electrónico</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/><label>Contraseña</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/><button>Iniciar sesión</button></form>{msg&&<p className="message">{msg}</p>}</div></main>;
}
