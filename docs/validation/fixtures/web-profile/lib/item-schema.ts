import { z } from 'zod';

export const itemSchema = z.object({
  name: z.string().trim().min(2, 'Informe pelo menos 2 caracteres.').max(80, 'Use até 80 caracteres.'),
  quantity: z.number().int('Use uma quantidade inteira.').min(0, 'A quantidade não pode ser negativa.').max(999, 'Use no máximo 999.').nullable(),
  status: z.enum(['available', 'maintenance']),
}).strict();

export const itemFormSchema = itemSchema.extend({
  quantity: z.union([z.number(), z.literal(''), z.null()])
    .transform((value) => value === '' ? null : value)
    .pipe(itemSchema.shape.quantity),
});

export type ItemFormInput = z.input<typeof itemFormSchema>;
export type Item = z.output<typeof itemSchema>;

export const itemDefaults: ItemFormInput = {
  name: '', quantity: '', status: 'available',
};
