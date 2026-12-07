export default function Buscador({ placeholder }) {
  return (
    <form role="search" id="buscador-ecoruta">
      <label htmlFor="destino">¿Dónde quieres ir?</label>
      <input
        type="search"
        id="destino"
        name="destino"
        placeholder={placeholder}
      />
      <button type="submit">Buscar</button>
    </form>
  );
}
