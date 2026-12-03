
import { Link } from 'react-router-dom'

const planets = [
  { color: '#f59e0b', duration: 8, size: 30, name: 'ARTE', path: '/art' },
  { color: '#22c55e', duration: 11, size: 28, name: 'PROGRAMACIÓN', path: '/dev' },
  { color: '#3b82f6', duration: 14, size: 29, name: 'PLAY', path: '/play' },
  { color: '#ef4444', duration: 17, size: 27, name: 'ROPA', path: '/clothing' },
  { color: '#85430d', duration: 20, size: 29, name: 'FOTOGRAFÍA', path: '/photography' },
  { color: '#36d4f0', duration: 23, size: 30, name: 'EXPERIMENTOS', path: '/experiments' },
  { color: '#2dcc05', duration: 26, size: 28, name: 'RECICLADO', path: '/recycling' },
  { color: '#000000', duration: 29, size: 29, name: 'SOBRE KISIO', path: '/about' },
  { color: '#50504f', duration: 32, size: 27, name: 'CONTACTO', path: '/contact' },
]

export default function SolarSystem() {
  // Tiempo global: permite recuperar la fase orbital
  // aunque el usuario recargue la página.
  const currentTime = Date.now() / 1000

  return (
    <div className="solar-system">

      {/* SOL CENTRAL */}
      <div className="sun">
        <img src="/logos/kBlack.png" alt="Kisio" />
      </div>

      {/* PLANETAS */}
      {planets.map((planet, index) => {
        const diameter = 150 + index * 43

        // Calcula dónde debería estar el planeta actualmente.
        const phase = currentTime % planet.duration

        return (
          <div
            key={planet.name}
            className="orbit"
            style={{
              width: `${diameter}px`,
              height: `${diameter}px`,
              animationDuration: `${planet.duration}s`,
              animationDelay: `-${phase}s`,
              '--orbit-duration': `${planet.duration}s`,
              '--orbit-delay': `-${phase}s`,
            }}
          >
            <Link
              to={planet.path}
              className="planet"
              aria-label={`Ir a ${planet.name}`}
              style={{
                width: `${planet.size}px`,
                height: `${planet.size}px`,
                backgroundColor: planet.color,
                boxShadow: `0 0 18px ${planet.color}90`,
              }}
            >
              <img src="/logos/kWhite.png" alt="" />

              {/* ETIQUETA */}
              <span
                className="planet-label"
                style={{
                  '--planet-color': planet.color,
                }}
              >
                <strong>{planet.name}</strong>
                <small>{planet.path}</small>
              </span>
            </Link>
          </div>
        )
      })}

    </div>
  )
}
