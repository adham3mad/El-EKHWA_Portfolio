import {
  Cable,
  Cog,
  CircuitBoard,
  Cpu,
  Droplet,
  Droplets,
  Flame,
  Gauge,
  Package,
  ScanLine,
  Settings2,
  ToggleLeft,
  Warehouse,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import type { EquipmentIconKey, RepairIconKey, ServiceIconKey } from '@/lib/content'

export const serviceIcons: Record<ServiceIconKey, LucideIcon> = {
  wrench: Wrench,
  scan: ScanLine,
  gauge: Gauge,
  settings: Settings2,
  cog: Cog,
  package: Package,
}

export const equipmentIcons: Record<EquipmentIconKey, LucideIcon> = {
  office: Warehouse,
  cable: Cable,
  programming: CircuitBoard,
  workspace: Wrench,
}

export const repairIcons: Record<RepairIconKey, LucideIcon> = {
  zap: Zap,
  gauge: Gauge,
  flame: Flame,
  wrench: Wrench,
  droplets: Droplets,
  cable: Cable,
  scan: ScanLine,
  droplet: Droplet,
  cpu: Cpu,
  toggle: ToggleLeft,
}
