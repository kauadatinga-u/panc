// TODO: botÃ£o reutilizÃ¡vel para aÃ§Ãµes como editar e excluir.
export default function BotaoAcao({ children, ...props }) {
  return (
    <button type="button" {...props}>
      {children}
    </button>
  );
}