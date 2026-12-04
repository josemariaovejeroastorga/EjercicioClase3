import './DiagramaFlujoDeObra.css';

const SboNodeIcon = ({ step }) => {
  const doorPoints = {
    1: '40,25 48,22 48,75 40,75',
    2: '40,20 56,14 56,82 40,75',
    3: '40,16 66,8 66,88 40,75',
    4: '40,12 74,4 74,94 40,75',
  };

  return (
    <svg
      viewBox="0 0 80 100"
      className="sbo-icon"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Base / Sombra del logo SBO */}
      <polygon
        points="12,75 40,75 62,92 20,92"
        className={`sbo-base ${step >= 2 ? 'sbo-base--activa' : ''}`}
      />

      {/* Hoja de puerta celeste que se abre por etapa */}
      <polygon
        points={doorPoints[step] || doorPoints[1]}
        className="sbo-puerta"
      />

      {/* Punto característico del logo SBO */}
      <circle
        cx="22"
        cy="50"
        r={step === 1 ? '4.5' : '3'}
        className={`sbo-punto ${step === 1 ? 'sbo-punto--destacado' : ''}`}
      />
    </svg>
  );
};

const etapasObra = [
  {
    step: 1,
    titulo: '1. Planificación',
    subtitulo: 'Cómputo y presupuesto',
    descripcion: 'Organizá planos, rubros y costos iniciales antes de mover el primer ladrillo.',
  },
  {
    step: 2,
    titulo: '2. Abastecimiento',
    subtitulo: 'Compras y materiales',
    descripcion: 'Controlá pedidos, proveedores y acopios para que nunca falte material en obra.',
  },
  {
    step: 3,
    titulo: '3. Ejecución',
    subtitulo: 'Avance y seguimiento',
    descripcion: 'Supervisá etapas, gremios y certificaciones en tiempo real desde un solo lugar.',
  },
  {
    step: 4,
    titulo: '4. Entrega',
    subtitulo: 'Control y cierre',
    descripcion: 'Verificá terminaciones, balances finales y entregá la obra con total respaldo.',
  },
];

export default function DiagramaFlujoDeObra() {
  return (
    <section className="sbo-flujo-section">
      <div className="sbo-flujo-container">
        <header className="sbo-flujo-header">
          <span className="sbo-eyebrow">Gestión Integral de Obra</span>
          <h2 className="sbo-titulo">Tu proyecto, bajo control de principio a fin</h2>
          <p className="sbo-bajada">
            Con SBO transformás la complejidad de la construcción en un flujo ordenado, predecible y transparente.
          </p>
        </header>

        <div className="sbo-flujo-grid">
          <div className="sbo-linea-conectora" aria-hidden="true" />

          {etapasObra.map((etapa) => (
            <article key={etapa.step} className="sbo-paso-card">
              <div className="sbo-icono-box">
                <SboNodeIcon step={etapa.step} />
              </div>

              <h3 className="sbo-paso-titulo">{etapa.titulo}</h3>
              <span className="sbo-paso-subtitulo">{etapa.subtitulo}</span>
              <p className="sbo-paso-desc">{etapa.descripcion}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}