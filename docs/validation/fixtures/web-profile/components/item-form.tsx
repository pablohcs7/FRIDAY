'use client';

import { Alert, Button, Group, NativeSelect, NumberInput, Stack, TextInput } from '@mantine/core';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { itemDefaults, itemFormSchema, type Item, type ItemFormInput } from '../lib/item-schema';

export function ItemForm({ onSave, onCancel }: { onSave: (item: Item) => Promise<void>; onCancel: () => void }) {
  const { control, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm<ItemFormInput, undefined, Item>({
    resolver: zodResolver(itemFormSchema), defaultValues: itemDefaults, mode: 'onBlur',
  });
  return <form noValidate onSubmit={handleSubmit(async (item) => {
    try { await onSave(item); }
    catch { setError('root', { message: 'Não foi possível validar o item. Seus dados foram mantidos. Tente novamente.' }); }
  })}>
    <Stack gap="lg">
      {errors.root && <Alert color="red" role="alert">{errors.root.message}</Alert>}
      <Controller control={control} name="name" render={({ field, fieldState }) =>
        <TextInput {...field} data-autofocus label="Nome do item" description="Entre 2 e 80 caracteres." required autoComplete="off" readOnly={isSubmitting} error={fieldState.error?.message} />
      } />
      <Controller control={control} name="quantity" render={({ field, fieldState }) =>
        <NumberInput {...field} value={field.value ?? ''} label="Quantidade" description="Opcional. Vazio significa quantidade não informada." clampBehavior="none" readOnly={isSubmitting} error={fieldState.error?.message} />
      } />
      <Controller control={control} name="status" render={({ field, fieldState }) =>
        <NativeSelect {...field} label="Disponibilidade" disabled={isSubmitting} data={[{ value: 'available', label: 'Disponível' }, { value: 'maintenance', label: 'Em manutenção' }]} error={fieldState.error?.message} />
      } />
      <Group justify="space-between">
        <Button type="button" variant="subtle" disabled={isSubmitting} onClick={() => reset(itemDefaults)}>Limpar campos</Button>
        <Group gap="xs">
          <Button type="button" variant="default" disabled={isSubmitting} onClick={onCancel}>Cancelar</Button>
          <Button type="submit" loading={isSubmitting} disabled={isSubmitting}>Adicionar item</Button>
        </Group>
      </Group>
    </Stack>
  </form>;
}
