import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

/**
 * Render a component of the site to the static HTML the build produces.
 * @param component - the component to render
 * @param props - its props
 * @returns the HTML
 */
export function show<Props extends object>(component: (props: Props) => React.ReactNode, props: Props) {
  return renderToStaticMarkup(createElement(component as (props: Props) => React.ReactElement, props))
}
