import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rol, setRol] = useState("profesor");
    const [errorMsj, setErrorMsj] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        console.log("CLICK EN REGISTRO"); // ✔ DEBUG

        setErrorMsj("");

        try {
            const respuesta = await fetch("http://localhost:3000/api/auth/registrar", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nombre, email, password, rol }),
            });

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                setErrorMsj(datos.mensaje || "Error al registrar usuario");
                return;
            }

            alert("Usuario creado correctamente ✔");
            navigate("/login");

        } catch (error) {
            console.error(error);
            setErrorMsj("Error de conexión con el servidor");
        }
    };

    return (
        <section style={{ maxWidth: "400px", margin: "2rem auto", textAlign: "center" }}>
            <h2>Registro</h2>

            {errorMsj && <p style={{ color: "red" }}>{errorMsj}</p>}

            <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

                <input
                    type="text"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <select value={rol} onChange={(e) => setRol(e.target.value)}>
                    <option value="profesor">Profesor</option>
                    <option value="admin">Admin</option>
                </select>

                <button type="submit">
                    Registrarse
                </button>
            </form>
        </section>
    );
}