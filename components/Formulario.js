// TODO: formulÃ¡rio reutilizÃ¡vel com estado, erros e envio.
export default function Formulario({ children, ...props }) {
  return <form {...props}>{children}</form>;
}