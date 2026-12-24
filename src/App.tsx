function App() {
  return (
    <main className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-header__eyebrow">SETUP COMPLETADO</span>
          <h1 className="section-header__title">
            DANIEL <span>SERMEÑO</span>
          </h1>
          <p className="section-header__subtitle">
            Sistema de diseño SCSS y tipografía cargados correctamente.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <a href="#proyectos" className="btn btn--primary">
            Ver Proyectos
          </a>
          <a href="#cv" className="btn btn--secondary">
            Descargar CV
          </a>
        </div>
      </div>
    </main>
  );
}

export default App;