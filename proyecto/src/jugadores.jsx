import React from "react";
import "./jugadores.css";

import yamal from "./assets/Lamine Yamal.png";
import raphinha from "./assets/Raphinha.png";
import fermin from "./assets/fermin Lopez.png";
import Joan from "./assets/Joan Garcia.png";
import Lewandowski from "./assets/Lewandowski.png";

function Jugadores() {

  const jugadores = [
    {
      id: 1,
      nombre: "LAMINE YAMAL",
      posicion: "Atacante",
      imagen: yamal,
      partidos: 141,
      goles: 42,
      asistencias: 42
    },
    {
      id: 2,
      nombre: "RAPHINHA",
      posicion: "Atacante",
      imagen: raphinha,
      partidos: 120,
      goles: 30,
      asistencias: 28
    },
    {
      id: 3,
      nombre: "FERMÍN LÓPEZ",
      posicion: "Centrocampista",
      imagen: fermin,
      partidos: 90,
      goles: 15,
      asistencias: 10
    },
    {
        id: 4,
        nombre: "JOAN GARCÍA",
        posicion: "porterio",
        imagen: Joan,
        partidos: 31,
        porteria: 13,
        paradas: 85
    },
    {
        id: 5,
        nombre: "ROBERT Lewandowski",
        posicion: "Atacante",
        imagen: Lewandowski,
        partidos: 179,
        goles: 115,
        asistencias: 21
    },
    {
        id: 6,
        nombre: "Jules Koundé",
        posicion: "Defensa",
        imagen: Koude,
        partidos: 181,
        goles: 10,
        asistencias: 22
    },
    {
        id: 7,
        nombre: "Ferran Torres",
        posicion: "Atacante",
        imagen: Ferran,
        partidos: 193,
        goles: 60,
        asistencias: 20
    },
    {
        id: 8,
        nombre: "Marcus Rashford",
        posicion: "Atacante",
        imagen: Rashford,
        partidos: 36,
        goles: 10,
        asistencias: 10
    },
    {
        id: 9,
        nombre: "Frenkie De Jong"
    }

  ];

  return (
    <section className="jugadores">

      <h2 className="titulo">JUGADORES</h2>

      <div className="contenedor-jugadores">

        {jugadores.map((jugador) => (
          <div className="card-jugador" key={jugador.id}>

            <img
              src={jugador.imagen}
              alt={jugador.nombre}
              className="imagen-jugador"
            />

            <div className="overlay">

              <div className="info">
                <h3>{jugador.nombre}</h3>
                <p>{jugador.posicion}</p>
              </div>

              <div className="stats">

                <div>
                  <span>PARTIDOS</span>
                  <h4>{jugador.partidos}</h4>
                </div>

                <div>
                  <span>GOLES</span>
                  <h4>{jugador.goles}</h4>
                </div>
                <div>
                    <span>PORTERIA</span>
                    <h4>{jugador.porteria}</h4>
                </div>

                <div>
                    <spam>PARADAS</spam>
                    <h4>{jugador.paradas}</h4>
                </div>

                <div>
                  <span>ASISTENCIAS</span>
                  <h4>{jugador.asistencias}</h4>
                </div>

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Jugadores;