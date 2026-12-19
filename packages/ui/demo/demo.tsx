import { useState } from 'react'
import { Button, Card, IconOwl, Input, Switch, Textarea } from '../src/index.ts'

/**
 * Every shared component in every state, used as a visual test of the base theme.
 * @returns the demo page
 */
export function Demo() {
  const [enabled, setEnabled] = useState(true)
  return (
    <main className="mx-auto flex max-w-xl flex-col gap-6 p-8">
      <h1 className="flex items-center gap-3 text-2xl font-semibold">
        <IconOwl className="w-10" /> @shuunen/ui
      </h1>
      <Card name="buttons" className="gap-3 p-6">
        <div className="flex flex-wrap gap-2">
          <Button name="default">default</Button>
          <Button name="secondary" variant="secondary">
            secondary
          </Button>
          <Button name="outline" variant="outline">
            outline
          </Button>
          <Button name="ghost" variant="ghost">
            ghost
          </Button>
          <Button name="destructive" variant="destructive">
            destructive
          </Button>
          <Button name="link" variant="link">
            link
          </Button>
          <Button disabled name="disabled">
            disabled
          </Button>
        </div>
      </Card>
      <Card name="fields" className="gap-3 p-6">
        <Input name="input" placeholder="input" />
        <Input disabled name="input-disabled" placeholder="input disabled" />
        <Textarea name="textarea" placeholder="textarea" />
        <div className="flex items-center gap-3">
          <Switch checked={enabled} name="switch" onCheckedChange={setEnabled} />
          <Switch disabled name="switch-disabled" />
        </div>
      </Card>
    </main>
  )
}
