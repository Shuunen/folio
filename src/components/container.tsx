import { clsx } from 'clsx'
import type { ReactNode } from 'react'

type ContainerProps = { as?: 'div' | 'header' | 'section'; children: ReactNode; className?: string; component?: string; id?: string }

/**
 * Center the content of a page in the width of the site.
 * @param props - the tag to use, its content, its extra classes and its anchor
 * @param props.as - the tag to use
 * @param props.children - its content
 * @param props.className - its extra classes
 * @param props.component - the name shown in the data-component attribute, the one of the component that uses the container
 * @param props.id - its anchor
 * @returns the centered block
 */
export function Container({ as: Tag = 'div', children, className, component = 'Container', id }: ContainerProps) {
  return (
    <Tag className={clsx('mx-auto max-w-site px-8', className)} data-component={component} id={id}>
      {children}
    </Tag>
  )
}
