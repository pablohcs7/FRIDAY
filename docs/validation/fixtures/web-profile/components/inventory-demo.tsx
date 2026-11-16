'use client';

import { useState } from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import { Alert, Badge, Button, Group, Modal, Table, Text } from '@mantine/core';
import { ItemForm } from './item-form';
import { itemSchema, type Item } from '../lib/item-schema';

const Shell = styled.main`
  max-width: 1120px; margin: 0 auto; padding: 36px 32px 72px;
  @media (max-width: 600px) { padding: 24px 18px 48px; }
`;
const Masthead = styled.header`
  display: flex; justify-content: space-between; gap: 20px; align-items: center;
  border-bottom: 1px solid var(--fixture-border); padding-bottom: 24px;
  font-size: 13px; font-weight: 700; letter-spacing: .08em;
`;
const Hero = styled.section`
  padding: 64px 0 36px;
  h1 { font-size: clamp(32px, 5vw, 54px); line-height: 1.08; letter-spacing: -.045em; margin: 12px 0 20px; }
  p { max-width: 620px; color: var(--fixture-muted); font-size: 17px; line-height: 1.65; }
  @media (max-width: 600px) { padding-top: 36px; }
`;
const Panel = styled.section`
  background: var(--fixture-surface); border: 1px solid var(--fixture-border);
  border-radius: 18px; overflow: hidden; margin-top: 28px;
`;
const PanelHead = styled.div`
  display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap;
  gap: 16px; padding: 24px; border-bottom: 1px solid var(--fixture-border);
  h2 { margin: 0; font-size: 20px; }
`;
const Empty = styled.div`
  padding: 56px 24px; text-align: center;
  p { margin: 8px auto 0; max-width: 390px; color: var(--fixture-muted); line-height: 1.6; }
`;

export function InventoryDemo() {
  const [items, setItems] = useState<Item[]>([]);
  const [opened, setOpened] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const close = () => { if (!busy) setOpened(false); };

  async function saveItem(item: Item) {
    setBusy(true);
    try {
      const response = await fetch('/api/items', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(item) });
      if (!response.ok) throw new Error('Validation request failed');
      const body: unknown = await response.json();
      if (typeof body !== 'object' || body === null || !('item' in body)) throw new Error('Invalid response');
      const parsed = itemSchema.parse(body.item);
      setItems((current) => [...current, parsed]);
      setNotice('Item adicionado nesta sessão.');
      setOpened(false);
    } finally { setBusy(false); }
  }

  return <Shell data-testid="inventory-shell">
    <Masthead><span>FRIDAY / OFICINA</span><Link href="/guide">Guia da fixture</Link></Masthead>
    <Hero>
      <Badge variant="light" size="lg">PERFIL WEB · W-012</Badge>
      <h1>Inventário da oficina</h1>
      <p>Uma bancada pequena para conferir uma integração completa. Cadastre itens fictícios e mantenha a disponibilidade explícita.</p>
      <Text size="sm" c="dimmed">Dados apenas nesta página. Ao sair ou recarregar, a lista é limpa. Aparência provisória.</Text>
    </Hero>
    {notice && <Alert role="status" color="workshop">{notice}</Alert>}
    <Panel aria-labelledby="inventory-heading">
      <PanelHead>
        <Group gap="sm"><h2 id="inventory-heading">Itens da sessão</h2><Badge variant="light">{items.length}</Badge></Group>
        <Button onClick={() => { setNotice(''); setOpened(true); }}>Novo item</Button>
      </PanelHead>
      {items.length === 0 ? <Empty><strong>Nenhum item por aqui</strong><p>Comece com um item da oficina. A quantidade é opcional e não altera sua disponibilidade.</p></Empty> :
        <div>
        <Text hiddenFrom="sm" size="xs" c="dimmed" px="lg" pt="sm" pb="sm">Deslize a tabela para ver todas as colunas.</Text>
        <Table.ScrollContainer minWidth={520} type="native" tabIndex={0} role="region" aria-label="Tabela rolável dos itens">
          <Table horizontalSpacing="lg" verticalSpacing="md" aria-label="Itens da sessão">
            <Table.Thead><Table.Tr><Table.Th>Item</Table.Th><Table.Th>Quantidade</Table.Th><Table.Th>Disponibilidade</Table.Th></Table.Tr></Table.Thead>
            <Table.Tbody>{items.map((item, index) => <Table.Tr key={index}>
              <Table.Td>{item.name}</Table.Td><Table.Td>{item.quantity ?? 'Não informada'}</Table.Td>
              <Table.Td><Badge color={item.status === 'available' ? 'workshop' : 'yellow'} variant="light">{item.status === 'available' ? 'Disponível' : 'Em manutenção'}</Badge></Table.Td>
            </Table.Tr>)}</Table.Tbody>
          </Table>
        </Table.ScrollContainer>
        </div>}
    </Panel>
    <Modal opened={opened} onClose={close} title="Novo item da oficina" size="md" centered closeOnClickOutside={!busy} closeOnEscape={!busy} withCloseButton={!busy} closeButtonProps={{ 'aria-label': 'Fechar formulário' }} overlayProps={{ backgroundOpacity: 0.35, blur: 2 }}>
      {opened && <ItemForm onSave={saveItem} onCancel={close} />}
    </Modal>
  </Shell>;
}
