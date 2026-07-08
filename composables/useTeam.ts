// Single source of truth for the team — shared by the list (/team) and the detail (/team/[id]).
export type Status = 'ok' | 'warn' | 'risk'

export interface Member {
  id: string
  initials: string
  name: string
  email: string
  route: string
  precision: string
  streak: number
  metaDone: number
  metaTotal: number
  xp: number
  status: Status
  statusLabel: string
  tone: 'ok' | 'bad'
  since: string
}

const team: Member[] = [
  { id: 'julia-ramirez', initials: 'JR', name: 'Julia Ramírez', email: 'julia.ramirez@empresa.com', route: 'Objeciones 100%', precision: '94%', streak: 14, metaDone: 3, metaTotal: 3, xp: 3120, status: 'ok', statusLabel: 'Al día', tone: 'ok', since: 'nov 2025' },
  { id: 'ana-torres', initials: 'AT', name: 'Ana Torres', email: 'ana.torres@empresa.com', route: 'Cierre 40%', precision: '86%', streak: 12, metaDone: 2, metaTotal: 3, xp: 2480, status: 'ok', statusLabel: 'Al día', tone: 'ok', since: 'ene 2026' },
  { id: 'luis-perez', initials: 'LP', name: 'Luis Pérez', email: 'luis.perez@empresa.com', route: 'Cierre 25%', precision: '74%', streak: 3, metaDone: 1, metaTotal: 3, xp: 1240, status: 'warn', statusLabel: 'Flojo', tone: 'bad', since: 'feb 2026' },
  { id: 'tomas-nunez', initials: 'TN', name: 'Tomás Núñez', email: 'tomas.nunez@empresa.com', route: 'Objeciones 20%', precision: '63%', streak: 0, metaDone: 0, metaTotal: 3, xp: 620, status: 'risk', statusLabel: 'En riesgo', tone: 'bad', since: 'mar 2026' },
  { id: 'raul-vega', initials: 'RV', name: 'Raúl Vega', email: 'raul.vega@empresa.com', route: 'Cierre 10%', precision: '58%', streak: 0, metaDone: 0, metaTotal: 3, xp: 410, status: 'risk', statusLabel: 'En riesgo', tone: 'bad', since: 'mar 2026' },
]

export const useTeam = () => {
  const getById = (id: string) => team.find((m) => m.id === id) ?? team[0]
  return { team, getById }
}
