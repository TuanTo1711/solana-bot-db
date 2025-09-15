import { Prettify } from '@inquirer/type'
import PromptsRunner from 'node_modules/inquirer/dist/esm/ui/prompt'

type PromptReturnType<T> = Promise<Prettify<T>> & {
  ui: PromptsRunner<Prettify<T>>
}

export function wrapEscHanlder<T>(prompt: PromptReturnType<T>) {
  const controller = new AbortController()

  const escListener = (_, key) => {
    if (key.name === 'escape') {
      prompt.ui.close()
      process.stdin.removeListener('keypress', escListener)
    }
  }
  process.stdin.on('keypress', escListener)

  return prompt
}
