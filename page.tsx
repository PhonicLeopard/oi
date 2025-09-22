import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <section className="conteudo-principal">
        <div id="materias-container" className="grid-view">
          <article className="materia-card">
            <h3>Matemática</h3>
            <p>Revise desde a matemática básica até funções, geometria e probabilidade.</p>
            <Link href="/matematica" className="btn-acessar">Acessar Conteúdo</Link>
          </article>
          <article className="materia-card">
            <h3>Português e Literatura</h3>
            <p>Gramática, interpretação de texto, movimentos literários e muito mais.</p>
            <Link href="/portugues" className="btn-acessar">Acessar Conteúdo</Link>
          </article>
          <article className="materia-card">
            <h3>História</h3>
            <p>Explore a história do Brasil e do mundo, da antiguidade aos dias atuais.</p>
            <Link href="/historia" className="btn-acessar">Acessar Conteúdo</Link>
          </article>
          <article className="materia-card">
            <h3>Geografia</h3>
            <p>Estude a geografia física, humana, geopolítica e questões ambientais.</p>
            <Link href="/geografia" className="btn-acessar">Acessar Conteúdo</Link>
          </article>
          <article className="materia-card">
            <h3>Biologia</h3>
            <p>Aprofunde-se em citologia, genética, ecologia e fisiologia humana.</p>
            <Link href="/biologia" className="btn-acessar">Acessar Conteúdo</Link>
          </article>
          <article className="materia-card">
            <h3>Química</h3>
            <p>Domine a química geral, físico-química e química orgânica.</p>
            <Link href="/quimica" className="btn-acessar">Acessar Conteúdo</Link>
          </article>
          <article className="materia-card">
            <h3>Física</h3>
            <p>Entenda os conceitos de cinemática, dinâmica, eletromagnetismo e termologia.</p>
            <Link href="/fisica" className="btn-acessar">Acessar Conteúdo</Link>
          </article>
          <article className="materia-card">
            <h3>Inglês</h3>
            <p>Pratique interpretação de textos e vocabulário para as provas de língua estrangeira.</p>
            <Link href="/ingles" className="btn-acessar">Acessar Conteúdo</Link>
          </article>
          <article className="materia-card">
            <h3>Espanhol</h3>
            <p>Aprimore sua leitura, vocabulário e compreensão da língua espanhola.</p>
            <Link href="/espanhol" className="btn-acessar">Acessar Conteúdo</Link>
          </article>
          <article className="materia-card">
            <h3>Educação Física</h3>
            <p>Revise temas como saúde, esportes, corpo humano e práticas corporais.</p>
            <Link href="/educacao-fisica" className="btn-acessar">Acessar Conteúdo</Link>
          </article>
        </div>
      </section>

      <section className="provas-antigas-section" id="provas-hub">
        <h2>Pratique com Provas Antigas</h2>
        <p>Acesse o acervo completo de provas dos principais vestibulares do país.</p>
        <div className="provas-hub-container">
          <Link href="/enem" className="card-link-wrapper">
            <article className="prova-card-hub">
              <h3>ENEM</h3>
              <p>Acesse todas as provas e gabaritos do Exame Nacional do Ensino Médio.</p>
            </article>
          </Link>
          <Link href="/fuvest" className="card-link-wrapper">
            <article className="prova-card-hub">
              <h3>FUVEST</h3>
              <p>Prepare-se com as provas anteriores do vestibular da USP.</p>
            </article>
          </Link>
          <Link href="/unicamp" className="card-link-wrapper">
            <article className="prova-card-hub">
              <h3>UNICAMP</h3>
              <p>Confira o acervo de provas da Universidade Estadual de Campinas.</p>
            </article>
          </Link>
          <a href="#" className="card-link-wrapper">
            <article className="prova-card-hub">
              <h3>UNESP</h3>
              <p>Estude com as provas da Universidade Estadual Paulista.</p>
            </article>
          </a>
        </div>
      </section>
    </>
  );
}