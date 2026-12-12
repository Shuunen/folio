import { fireEvent, render } from '@testing-library/react'
import { Button, Card, cn, IconOwl, Input, Switch, Textarea } from './index.ts'

describe('cn', () => {
  it('merges classes and lets the last tailwind class win', () => {
    expect(cn('p-2 text-sm', false, 'p-4')).toBe('text-sm p-4')
  })
})

describe('Button', () => {
  it('renders a button of type button with a test id built from its name', () => {
    const { getByTestId } = render(<Button name="go">go</Button>)
    const button = getByTestId('button-go')
    expect([button.tagName, button.getAttribute('type'), button.textContent]).toStrictEqual(['BUTTON', 'button', 'go'])
  })

  it('applies the variant and size classes', () => {
    const { getByTestId } = render(
      <Button name="del" size="icon" variant="destructive">
        x
      </Button>,
    )
    expect(getByTestId('button-del').className).toContain('bg-destructive')
    expect(getByTestId('button-del').className).toContain('size-9')
  })

  it('calls onClick and ignores clicks when disabled', () => {
    const onClick = vi.fn<() => void>()
    const { getByTestId } = render(
      <>
        <Button name="on" onClick={onClick}>
          on
        </Button>
        <Button disabled name="off" onClick={onClick}>
          off
        </Button>
      </>,
    )
    fireEvent.click(getByTestId('button-on'))
    fireEvent.click(getByTestId('button-off'))
    expect(onClick).toHaveBeenCalledOnce()
  })
})

describe('Card', () => {
  it('renders its children in a div with a test id built from its name', () => {
    const { getByTestId } = render(<Card name="box">hello</Card>)
    expect([getByTestId('card-box').tagName, getByTestId('card-box').textContent]).toStrictEqual(['DIV', 'hello'])
  })
})

describe('Input and Textarea', () => {
  it('reports typed values', () => {
    const onChange = vi.fn<(value: string) => void>()
    const { getByTestId } = render(
      <>
        <Input name="a" onChange={event => onChange(event.target.value)} />
        <Textarea name="b" onChange={event => onChange(event.target.value)} />
      </>,
    )
    fireEvent.change(getByTestId('input-a'), { target: { value: 'one' } })
    fireEvent.change(getByTestId('textarea-b'), { target: { value: 'two' } })
    expect(onChange.mock.calls).toStrictEqual([['one'], ['two']])
  })
})

describe('Switch', () => {
  it('reports the new checked state when clicked', () => {
    const onChange = vi.fn<(checked: boolean) => void>()
    const { getByTestId } = render(<Switch checked={false} name="s" onCheckedChange={onChange} />)
    fireEvent.click(getByTestId('switch-s'))
    expect(onChange.mock.calls[0]?.[0]).toBe(true)
  })

  it('exposes its checked state to assistive technologies', () => {
    const { getByTestId } = render(<Switch checked name="s" onCheckedChange={() => undefined} />)
    expect(getByTestId('switch-s').getAttribute('aria-checked')).toBe('true')
  })

  it('does not change when disabled and supports the small size', () => {
    const onChange = vi.fn<(checked: boolean) => void>()
    const { getByTestId } = render(<Switch disabled name="s" onCheckedChange={onChange} size="sm" />)
    fireEvent.click(getByTestId('switch-s'))
    expect([onChange.mock.calls.length, getByTestId('switch-s').dataset.size]).toStrictEqual([0, 'sm'])
  })
})

describe('IconOwl', () => {
  it('renders an svg titled Owl Icon', () => {
    const { container } = render(<IconOwl className="w-4" />)
    expect([container.querySelector('svg')?.getAttribute('class'), container.querySelector('title')?.textContent]).toStrictEqual(['w-4', 'Owl Icon'])
  })
})
