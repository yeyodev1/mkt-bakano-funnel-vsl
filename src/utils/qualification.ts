export const VERTICAL_OPTIONS = [
  { value: 'servicio', label: 'Servicios' },
  { value: 'producto', label: 'Producto' },
  { value: 'gastronomia', label: 'Gastronomía' },
] as const

export const ROLE_OPTIONS = [
  { value: 'dueno', label: 'Dueño/a' },
  { value: 'socio', label: 'Socio/a' },
  { value: 'director', label: 'Director/a o gerente' },
  { value: 'empleado', label: 'Empleado/a' },
] as const

export const REVENUE_OPTIONS = [
  { value: '<8k', label: 'Menos de $8,000 USD' },
  { value: '8k-20k', label: 'Entre $8,000 y $20,000 USD' },
  { value: '20k-50k', label: 'Entre $20,000 y $50,000 USD' },
  { value: '50k-100k', label: 'Entre $50,000 y $100,000 USD' },
  { value: '>100k', label: 'Más de $100,000 USD' },
] as const

export const VERTICAL_LABELS = Object.fromEntries(
  VERTICAL_OPTIONS.map((option) => [option.value, option.label]),
)
export const ROLE_LABELS = Object.fromEntries(
  ROLE_OPTIONS.map((option) => [option.value, option.label]),
)
export const REVENUE_LABELS = Object.fromEntries(
  REVENUE_OPTIONS.map((option) => [option.value, option.label]),
)

// Solo negocios de servicios. Todo lo demás se descarta (pero se almacena vía webhook).
const QUALIFIED_VERTICALS = new Set(['servicio'])
// Director/gerente cuenta como decisor: con facturación alta es interlocutor válido
const DECISION_MAKER_ROLES = new Set(['dueno', 'socio', 'director'])
// Umbral mínimo: $8,000 USD mensuales
const QUALIFIED_REVENUE = new Set(['8k-20k', '20k-50k', '50k-100k', '>100k'])

export const QUALIFIED_TAG = 'lead-calificado-servicios-8k'
export const NURTURE_TAG = 'nutricion-no-califica'
export const QUALIFIED_STATUS = 'qualified_8k_servicios_owner'

export function qualifiesAsHighValueLead(
  vertical: string,
  role: string,
  revenue: string,
  objective: string,
): boolean {
  return (
    QUALIFIED_VERTICALS.has(vertical) &&
    DECISION_MAKER_ROLES.has(role) &&
    QUALIFIED_REVENUE.has(revenue) &&
    objective !== 'viral'
  )
}
