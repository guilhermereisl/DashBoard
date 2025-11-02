export default function Header() {
  return (
    <header className="header">
      <form>
        <input type="text" placeholder="Pesquisar..." />
        <button type="submit">Buscar</button>
      </form>
      <section>Área do Usuário</section>
    </header>
  );
}
