import { useId, useState, type ReactNode } from 'react'
import { Plus } from '@phosphor-icons/react'

interface CollapsibleProps {
  label: string
  className?: string
  children: ReactNode
}

export function Collapsible({ label, className = '', children }: CollapsibleProps) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <>
      <button
        type="button"
        className={`flex cursor-pointer items-center justify-between gap-3 text-left transition-colors duration-300 hover:text-accent ${className}`}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
      >
        {label}
        <Plus size={18} className={`shrink-0 transition-transform duration-500 ease-smooth ${open ? 'rotate-45' : ''}`} aria-hidden="true" />
      </button>
      <div id={panelId} className="collapse-panel" data-open={open} inert={!open}>
        <div className="overflow-hidden">{children}</div>
      </div>
    </>
  )
}
