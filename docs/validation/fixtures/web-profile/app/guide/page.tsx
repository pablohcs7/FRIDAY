import Link from 'next/link';

export default function Guide() {
  return <main style={{ maxWidth: 800, margin: '64px auto', padding: 24 }}>
    <p>FRIDAY / PERFIL WEB</p>
    <h1>Guia da fixture</h1>
    <p>Cadastre um item fictício, informe sua disponibilidade e confira a resposta. Quantidade vazia permanece sem informação; zero não significa manutenção.</p>
    <p>Os itens ficam somente na página atual. Recarregar ou sair da página limpa a lista. Nenhum dado é persistido pelo servidor.</p>
    <p>Aparência provisória. Este exemplo valida uma combinação técnica e não é um produto em produção.</p>
    <Link href="/">Voltar ao inventário</Link>
  </main>;
}
