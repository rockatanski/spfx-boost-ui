# AiProvider

Connects the AI features of Boost UI with your AI model. Boost UI does not bring a model or an account: you decide where the requests go, and nothing is sent without an `AiProvider`.

```tsx
import { AiProvider } from 'spfx-boost-ui'
```

## What it does

You put `AiProvider` once around your app and give it a `client`. The client is the connection to the model. All AI features below the provider use it:

| Component | With `AiProvider` | Without |
|---|---|---|
| [AiFormatterGenerator](ai-features.md#aiformattergenerator) | Creates SharePoint formatting JSON from a description | Renders nothing |
| [AiTextMenu](ai-features.md#aitextmenu) | Improves, shortens, summarizes or translates a text | Renders nothing |
| [FluentEditor](ai-features.md#fluenteditor-with-ai-button) | Shows the AI button in the ribbon | Works as usual, without the AI button |

So you can use the same code for customers with and without AI: leave the provider out and the AI features disappear.

## Quick start

```tsx
import * as React from 'react'
import { AiProvider, AiTextMenu, createBackendAiClient } from 'spfx-boost-ui'

// create the client once, outside of the component
const aiClient = createBackendAiClient({ url: 'https://contoso-ai.azurewebsites.net/api/complete' })

export const App: React.FC = () => {
  const [text, setText] = React.useState('kick-off on monday, we talk agenda')

  return (
    <AiProvider client={aiClient} locale="en-US">
      <p>{text}</p>
      <AiTextMenu text={text} onResult={setText} />
    </AiProvider>
  )
}
```

## Which client?

| Client | Use it when | Where is the key? |
|---|---|---|
| `createBackendAiClient` | Recommended for SharePoint. You have a small backend, e.g. an Azure Function | On your server |
| `createAzureOpenAiClient` | You use Azure OpenAI and your users sign in with Entra ID | No key, the user's token is sent |
| `createAnthropicAiClient` | You use Claude through your own proxy | On your proxy |
| Your own `AiClient` | Any other model or service | You decide |

**Never put an API key into an SPFx package.** Everyone who opens the page can read it in the browser.

### Your own backend

`createBackendAiClient` sends a `POST` request with this body and expects `{ "text": "..." }` as the answer:

```json
{
  "system": "You edit text for a business application. ...",
  "messages": [{ "role": "user", "content": "Improve the wording ..." }],
  "json": false,
  "maxTokens": 8000
}
```

Your backend adds the key, calls the model and returns its text. `json: true` means that the answer must be one JSON value.

When the backend is protected with Entra ID, pass the `AadHttpClient` of SPFx, so the request carries the token of the user:

```tsx
import { AadHttpClient } from '@microsoft/sp-http'

const aadClient = await this.context.aadHttpClientFactory.getClient('api://contoso-ai')

const aiClient = createBackendAiClient({
  url: 'https://contoso-ai.azurewebsites.net/api/complete',
  fetch: (url, init) => aadClient.fetch(url, AadHttpClient.configurations.v1, init as any) as any,
})
```

### Azure OpenAI

```tsx
const aiClient = createAzureOpenAiClient({
  endpoint: 'https://contoso.openai.azure.com',
  deployment: 'my-deployment',
  getToken: async () => {
    const provider = await this.context.aadTokenProviderFactory.getTokenProvider()
    return provider.getToken('https://cognitiveservices.azure.com')
  },
})
```

The users need access to the Azure OpenAI resource, and an administrator has to approve the API permission of your package.

### Claude

Install the SDK, it is an optional dependency: `npm install @anthropic-ai/sdk`. Point it to your own proxy that adds the key:

```tsx
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  baseURL: 'https://contoso-ai.azurewebsites.net/claude',
  apiKey: 'added-by-the-proxy',
  dangerouslyAllowBrowser: true,
})

const aiClient = createAnthropicAiClient(anthropic)
```

### Your own client

An `AiClient` is an object with one function:

```tsx
const aiClient: AiClient = {
  complete: async ({ system, messages, json, maxTokens, signal }) => {
    const text = await askMyModel(system, messages, signal)
    return { text }
  },
}
```

## Use AI in your own components

`useAi()` returns the client of the provider, or `null` without a provider:

```tsx
import { aiTextAction, useAi } from 'spfx-boost-ui'

const SummaryButton = ({ text, onSummary }) => {
  const ai = useAi()
  if (!ai) return null

  return (
    <Button onClick={async () => onSummary(await aiTextAction(ai.client, 'summarize', text))}>
      Summarize
    </Button>
  )
}
```

`aiTextAction` and `generateFormatter` are the functions behind the components. When something goes wrong they throw an `AiError`. Its `reason` is `'refused'`, `'truncated'`, `'http'`, `'invalid-json'` or `'empty'`.

## Props

| Name | Type | Description |
|---|---|---|
| `client` * | `AiClient` | Connection to the model. Create it once, not on every render |
| `locale` | `string` | Language for generated texts, e.g. `de-DE`. The texts of the buttons and menus follow the site language |

`*` required.
