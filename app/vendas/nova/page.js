import { exigirLoginNaPagina } from "@/lib/auth";
import { listarProdutos } from "@/lib/services/produtos";
import NovaVendaForm from "@/components/NovaVendaForm";
 
export default async function NovaVenda() {
  await exigirLoginNaPagina();
  const produtos = listarProdutos();
 
  return (
    <div>
      <h1>Nova venda</h1>
      <NovaVendaForm produtos={produtos} />
    </div>
  );
}