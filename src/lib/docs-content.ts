import { slugify } from './utils';
export interface Page {
  slug: string;
  title: string;
  description?: string;
  content: string;
}
export interface NavItem {
  title: string;
  slug: string;
}
export interface NavGroup {
  title: string;
  items: NavItem[];
}
export type Navigation = (NavItem | NavGroup)[];
const rawContent: Omit<Page, 'slug'>[] = [
  {
    title: 'Overview',
    description: "Cloudflare's AI Gateway allows you to gain visibility and control over your AI apps.",
    content: `
# Overview
**Observe and control your AI applications.**
*Available on all plans*
Cloudflare's AI Gateway allows you to gain visibility and control over your AI apps. By connecting your apps to AI Gateway, you can gather insights on how people are using your application with analytics and logging and then control how your application scales with features such as caching, rate limiting, as well as request retries, model fallback, and more. Better yet - it only takes one line of code to get started.
Check out the [Get started guide](/docs/getting-started) to learn how to configure your applications with AI Gateway.
## Features
### Analytics
View metrics such as the number of requests, tokens, and the cost it takes to run your application.
[View Analytics](/docs/analytics)
### Logging
Gain insight on requests and errors.
[View Logging](/docs/logging)
### Caching
Serve requests directly from Cloudflare's cache instead of the original model provider for faster requests and cost savings.
[Use Caching](/docs/caching)
### Rate limiting
Control how your application scales by limiting the number of requests your application receives.
[Use Rate limiting](/docs/rate-limiting)
### Request retry and fallback
Improve resilience by defining request retry and model fallbacks in case of an error.
[Use Request retry and fallback](/docs/fallbacks)
### Your favorite providers
Workers AI, OpenAI, Azure OpenAI, HuggingFace, Replicate, and more work with AI Gateway.
[Use Your favorite providers](/docs/model-providers)
***
## Related products
**[Workers AI](https://developers.cloudflare.com/workers-ai/)**
Run machine learning models, powered by serverless GPUs, on Cloudflare’s global network.
**[Vectorize](https://developers.cloudflare.com/vectorize/)**
Build full-stack AI applications with Vectorize, Cloudflare's vector database. Adding Vectorize enables you to perform tasks such as semantic search, recommendations, anomaly detection or can be used to provide context and memory to an LLM.
## More resources
**[Developer Discord](https://discord.cloudflare.com)**
Connect with the Workers community on Discord to ask questions, show what you are building, and discuss the platform with other developers.
**[Use cases](https://developers.cloudflare.com/use-cases/ai/)**
Learn how you can build and deploy ambitious AI applications to Cloudflare's global network.
**[@CloudflareDev](https://x.com/cloudflaredev)**
Follow @CloudflareDev on Twitter to learn about product announcements, and what is new in Cloudflare Workers.
`
  },
  {
    title: '404 - Page Not Found',
    content: `
# 404
Check the URL, try using our [search](https://developers.cloudflare.com/search/) or try our LLM-friendly [llms.txt directory](https://developers.cloudflare.com/llms.txt).
`
  },
  {
    title: 'AI Assistant',
    content: `
# AI Assistant
This page is for the AI Assistant feature. Content to be added.
`
  },
  {
    title: 'REST API reference',
    content: `
# REST API Reference
This page will contain the REST API reference for the AI Gateway. Content to be added.
`
  },
  {
    title: 'Changelog',
    description: 'Subscribe to RSS',
    content: `
# Changelog
[Subscribe to RSS](https://developers.cloudflare.com/ai-gateway/changelog/index.xml)
## 2025-06-18
**New GA providers**
We have moved the following providers out of beta and into GA:
* [Cartesia](/docs/cartesia)
* [Cerebras](/docs/cerebras)
* [DeepSeek](/docs/deepseek)
* [ElevenLabs](/docs/elevenlabs)
* [OpenRouter](/docs/openrouter)
## 2025-05-28
**OpenAI Compatibility**
* Introduced a new [OpenAI-compatible chat completions endpoint](/docs/openai-compatibility) to simplify switching between different AI providers without major code modifications.
## 2025-04-22
* Increased Max Number of Gateways per account: Raised the maximum number of gateways per account from 10 to 20 for paid users. This gives you greater flexibility in managing your applications as you build and scale.
* Streaming WebSocket Bug Fix: Resolved an issue affecting streaming responses over [WebSockets](/docs/websockets-api). This fix ensures more reliable and consistent streaming behavior across all supported AI providers.
* Increased Timeout Limits: Extended the default timeout for AI Gateway requests beyond the previous 100-second limit. This enhancement improves support for long-running requests.
## 2025-04-02
**Cache Key Calculation Changes**
* We have updated how [cache](/docs/caching) keys are calculated. As a result, new cache entries will be created, and you may experience more cache misses than usual during this transition. Please monitor your traffic and performance, and let us know if you encounter any issues.
## 2025-03-18
**WebSockets**
* Added [WebSockets API](/docs/websockets-api) to provide a persistent connection for AI interactions, eliminating repeated handshakes and reducing latency.
## 2025-02-26
**Guardrails**
* Added [Guardrails](/docs/guardrails) help deploy AI applications safely by intercepting and evaluating both user prompts and model responses for harmful content.
## 2025-02-19
**Updated Log Storage Settings**
* Introduced customizable log storage settings, enabling users to:
  * Define the maximum number of logs stored per gateway.
  * Choose how logs are handled when the storage limit is reached:
    * **On** - Automatically delete the oldest logs to ensure new logs are always saved.
    * **Off** - Stop saving new logs when the storage limit is reached.
## 2025-02-06
**Added request handling**
* Added [request handling options](/docs/request-handling) to help manage AI provider interactions effectively, ensuring your applications remain responsive and reliable.
## 2025-02-05
**New AI Gateway providers**
* **Configuration**: Added [ElevenLabs](https://elevenlabs.io/), [Cartesia](https://docs.cartesia.ai/), and [Cerebras](https://inference-docs.cerebras.ai/) as new providers.
## 2025-01-02
**DeepSeek**
* **Configuration**: Added [DeepSeek](/docs/deepseek) as a new provider.
## 2024-12-17
**AI Gateway Dashboard**
* Updated dashboard to view performance, costs, and stats across all gateways.
## 2024-12-13
**Bug Fixes**
* **Bug Fixes**: Fixed Anthropic errors being cached.
* **Bug Fixes**: Fixed \`env.AI.run()\` requests using authenticated gateways returning authentication error.
## 2024-11-28
**OpenRouter**
* **Configuration**: Added [OpenRouter](/docs/openrouter) as a new provider.
## 2024-11-19
**WebSockets API**
* **Configuration**: Added [WebSockets API](/docs/websockets-api) which provides a single persistent connection, enabling continuous communication.
## 2024-11-19
**Authentication**
* **Configuration**: Added [Authentication](/docs/authentication) which adds security by requiring a valid authorization token for each request.
## 2024-10-28
**Grok**
* **Providers**: Added [Grok](/docs/grok) as a new provider.
## 2024-10-17
**Vercel SDK**
Added [Vercel AI SDK](/docs/vercel-ai-sdk). The SDK supports many different AI providers, tools for streaming completions, and more.
## 2024-09-26
**Persistent logs**
* **Logs**: AI Gateway now has [logs that persist](/docs/logging), giving you the flexibility to store them for your preferred duration.
## 2024-09-26
**Logpush**
* **Logs**: Securely export logs to an external storage location using [Logpush](/docs/workers-logpush).
## 2024-09-26
**Pricing**
* **Pricing**: Added [pricing](/docs/pricing) for storing logs persistently.
## 2024-09-26
**Evaluations**
* **Configurations**: Use AI Gateway’s [Evaluations](/docs/evaluations) to make informed decisions on how to optimize your AI application.
## 2024-09-10
**Custom costs**
* **Configuration**: AI Gateway now allows you to set custom costs at the request level [custom costs](/docs/custom-costs) to requests, accurately reflect your unique pricing, overriding the default or public model costs.
## 2024-08-02
**Mistral AI**
* **Providers**: Added [Mistral AI](/docs/mistral-ai) as a new provider.
## 2024-07-23
**Google AI Studio**
* **Providers**: Added [Google AI Studio](/docs/google-ai-studio) as a new provider.
## 2024-07-10
**Custom metadata**
AI Gateway now supports adding [custom metadata](/docs/custom-metadata) to requests, improving tracking and analysis of incoming requests.
## 2024-07-09
**Logs**
[Logs](/docs/analytics/#logging) are now available for the last 24 hours.
## 2024-06-24
**Custom cache key headers**
AI Gateway now supports [custom cache key headers](/docs/caching/#custom-cache-key-cf-aig-cache-key).
## 2024-06-18
**Access an AI Gateway through a Worker**
Workers AI now natively supports [AI Gateway](/docs/workers-ai/#worker).
## 2024-05-22
**AI Gateway is now GA**
AI Gateway is moving from beta to GA.
## 2024-05-16
* **Providers**: Added [Cohere](/docs/cohere) and [Groq](/docs/groq) as new providers.
## 2024-05-09
* Added new endpoints to the [REST API](https://developers.cloudflare.com/api/resources/ai_gateway/methods/create/).
## 2024-03-26
* [LLM Side Channel vulnerability fixed](https://blog.cloudflare.com/ai-side-channel-attack-mitigated)
* **Providers**: Added Anthropic, Google Vertex, Perplexity as providers.
## 2023-10-26
* **Real-time Logs**: Logs are now real-time, showing logs for the last hour. If you have a need for persistent logs, please let the team know on Discord. We are building out a persistent logs feature for those who want to store their logs for longer.
* **Providers**: Azure OpenAI is now supported as a provider!
* **Docs**: Added Azure OpenAI example.
* **Bug Fixes**: Errors with costs and tokens should be fixed.
## 2023-10-09
* **Logs**: Logs will now be limited to the last 24h. If you have a use case that requires more logging, please reach out to the team on Discord.
* **Dashboard**: Logs now refresh automatically.
* **Docs**: Fixed Workers AI example in docs and dash.
* **Caching**: Embedding requests are now cacheable. Rate limit will not apply for cached requests.
* **Bug Fixes**: Identical requests to different providers are not wrongly served from cache anymore. Streaming now works as expected, including for the Universal endpoint.
* **Known Issues**: There's currently a bug with costs that we are investigating.
`
  },
  {
    title: 'OpenAI Compatibility',
    description: "Cloudflare's AI Gateway offers an OpenAI-compatible /chat/completions endpoint, enabling integration with multiple AI providers using a single URL.",
    content: `
# OpenAI Compatibility
Cloudflare's AI Gateway offers an OpenAI-compatible \`/chat/completions\` endpoint, enabling integration with multiple AI providers using a single URL. This feature simplifies the integration process, allowing for seamless switching between different models without significant code modifications.
## Endpoint URL
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/compat/chat/completions
\`\`\`
Replace \`{account_id}\` and \`{gateway_id}\` with your Cloudflare account and gateway IDs.
## Parameters
Switch providers by changing the \`model\` and \`apiKey\` parameters.
Specify the model using \`{provider}/{model}\` format. For example:
* \`openai/gpt-4o-mini\`
* \`google-ai-studio/gemini-2.0-flash\`
* \`anthropic/claude-3-haiku\`
## Examples
### OpenAI SDK
\`\`\`js
import OpenAI from "openai";
const client = new OpenAI({
  apiKey: "YOUR_PROVIDER_API_KEY", // Provider API key
  // NOTE: the OpenAI client automatically adds /chat/completions to the end of the URL, you should not add it yourself.
  baseURL: "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/compat",
});
const response = await client.chat.completions.create({
  model: "google-ai-studio/gemini-2.0-flash",
  messages: [{ role: "user", content: "What is Cloudflare?" }],
});
console.log(response.choices[0].message.content);
\`\`\`
### cURL
\`\`\`bash
curl -X POST https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/compat/chat/completions \\
  --header 'Authorization: Bearer {openai_token}' \\
  --header 'Content-Type: application/json' \\
  --data '{
    "model": "google-ai-studio/gemini-2.0-flash",
    "messages": [
      {
        "role": "user",
        "content": "What is Cloudflare?"
      }
    ]
  }'
\`\`\`
### Universal provider
You can also use this pattern with the [Universal Endpoint](/docs/universal-endpoint) to add [fallbacks](/docs/fallbacks) across multiple providers. When used in combination, every request will return the same standardized format, whether from the primary or fallback model. This behavior means that you do not have to add extra parsing logic to your app.
\`\`\`ts
export interface Env {
  AI: Ai;
}
export default {
  async fetch(request: Request, env: Env) {
    return env.AI.gateway("default").run({
      provider: "compat",
      endpoint: "chat/completions",
      headers: {
        authorization: "Bearer",
      },
      query: {
        model: "google-ai-studio/gemini-2.0-flash",
        messages: [
          {
            role: "user",
            content: "What is Cloudflare?",
          },
        ],
      },
    });
  },
};
\`\`\`
## Supported Providers
The OpenAI-compatible endpoint supports models from the following providers:
* [Anthropic](/docs/anthropic)
* [OpenAI](/docs/openai)
* [Groq](/docs/groq)
* [Mistral](/docs/mistral-ai)
* [Cohere](/docs/cohere)
* [Perplexity](/docs/perplexity)
* [Workers AI](/docs/workers-ai)
* [Google-AI-Studio](/docs/google-ai-studio)
* [Grok](/docs/grok)
* [DeepSeek](/docs/deepseek)
* [Cerebras](/docs/cerebras)
`
  },
  {
    title: 'Configuration',
    description: 'Configure your AI Gateway with multiple options and customizations.',
    content: `
# Configuration
Configure your AI Gateway with multiple options and customizations.
* [Caching](/docs/caching)
* [Fallbacks](/docs/fallbacks)
* [Custom costs](/docs/custom-costs)
* [Rate limiting](/docs/rate-limiting)
* [Custom metadata](/docs/custom-metadata)
* [Manage gateways](/docs/manage-gateways)
* [Request handling](/docs/request-handling)
* [Authentication](/docs/authentication)
`
  },
  {
    title: 'Architectures',
    description: 'Learn how you can use AI Gateway within your existing architecture.',
    content: `
# Architectures
Learn how you can use AI Gateway within your existing architecture.
## Reference architectures
Explore the following reference architectures that use AI Gateway:
[Multi-vendor AI observability and control](https://developers.cloudflare.com/reference-architecture/diagrams/ai/ai-multivendor-observability-control/)
[By shifting features such as rate limiting, caching, and error handling to the proxy layer, organizations can apply unified configurations across services and inference service providers.](https://developers.cloudflare.com/reference-architecture/diagrams/ai/ai-multivendor-observability-control/)
[Fullstack applications](https://developers.cloudflare.com/reference-architecture/diagrams/serverless/fullstack-application/)
[A practical example of how these services come together in a real fullstack application architecture.](https://developers.cloudflare.com/reference-architecture/diagrams/serverless/fullstack-application/)
`
  },
  {
    title: 'Evaluations',
    description: "Understanding your application's performance is essential for optimization.",
    content: `
# Evaluations
Understanding your application's performance is essential for optimization. Developers often have different priorities, and finding the optimal solution involves balancing key factors such as cost, latency, and accuracy. Some prioritize low-latency responses, while others focus on accuracy or cost-efficiency.
AI Gateway's Evaluations provide the data needed to make informed decisions on how to optimize your AI application. Whether it is adjusting the model, provider, or prompt, this feature delivers insights into key metrics around performance, speed, and cost. It empowers developers to better understand their application's behavior, ensuring improved accuracy, reliability, and customer satisfaction.
Evaluations use datasets which are collections of logs stored for analysis. You can create datasets by applying filters in the Logs tab, which help narrow down specific logs for evaluation.
Our first step toward comprehensive AI evaluations starts with human feedback (currently in open beta). We will continue to build and expand AI Gateway with additional evaluators.
[Learn how to set up an evaluation](/docs/set-up-evaluations) including creating datasets, selecting evaluators, and running the evaluation process.
`
  },
  {
    title: 'Getting started',
    description: 'In this guide, you will learn how to create your first AI Gateway.',
    content: `
# Getting started
In this guide, you will learn how to create your first AI Gateway. You can create multiple gateways to control different applications.
## Prerequisites
Before you get started, you need a Cloudflare account.
[Sign up](https://dash.cloudflare.com/sign-up)
## Create gateway
Then, create a new AI Gateway.
* **Dashboard**
  To set up an AI Gateway in the dashboard:
  1. Log into the [Cloudflare dashboard](https://dash.cloudflare.com/) and select your account.
  2. Go to **AI** > **AI Gateway**.
  3. Select **Create Gateway**.
  4. Enter your **Gateway name**. Note: Gateway name has a 64 character limit.
  5. Select **Create**.
* **API**
  To set up an AI Gateway using the API:
  1. [Create an API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) with the following permissions:
     * \`AI Gateway - Read\`
     * \`AI Gateway - Edit\`
  2. Get your [Account ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/).
  3. Using that API token and Account ID, send a [\`POST\` request](https://developers.cloudflare.com/api/resources/ai_gateway/methods/create/) to the Cloudflare API.
## Choosing gateway authentication
When setting up a new gateway, you can choose between an authenticated and unauthenticated gateway. Enabling an authenticated gateway requires each request to include a valid authorization token, adding an extra layer of security. We recommend using an authenticated gateway when storing logs to prevent unauthorized access and protect against invalid requests that can inflate log storage usage and make it harder to find the data you need. Learn more about setting up an [Authenticated Gateway](/docs/authentication).
## Connect application
Next, connect your AI provider to your gateway.
AI Gateway offers multiple endpoints for each Gateway you create - one endpoint per provider, and one Universal Endpoint. To use AI Gateway, you will need to create your own account with each provider and provide your API key. AI Gateway acts as a proxy for these requests, enabling observability, caching, and more.
Additionally, AI Gateway has a [WebSockets API](/docs/websockets-api) which provides a single persistent connection, enabling continuous communication. This API supports all AI providers connected to AI Gateway, including those that do not natively support WebSockets.
Below is a list of our supported model providers:
* [Amazon Bedrock](/docs/amazon-bedrock)
* [Anthropic](/docs/anthropic)
* [Azure OpenAI](/docs/azure-openai)
* [Cartesia](/docs/cartesia)
* [Cerebras](/docs/cerebras)
* [Cohere](/docs/cohere)
* [DeepSeek](/docs/deepseek)
* [ElevenLabs](/docs/elevenlabs)
* [Google AI Studio](/docs/google-ai-studio)
* [Google Vertex AI](/docs/google-vertex-ai)
* [Grok](/docs/grok)
* [Groq](/docs/groq)
* [HuggingFace](/docs/huggingface)
* [Mistral AI](/docs/mistral-ai)
* [OpenAI](/docs/openai)
* [OpenRouter](/docs/openrouter)
* [Perplexity](/docs/perplexity)
* [Replicate](/docs/replicate)
* [Workers AI](/docs/workers-ai)
If you do not have a provider preference, start with one of our dedicated tutorials:
* [OpenAI](/docs/deploy-a-worker-that-connects-to-openai-via-ai-gateway)
* [Workers AI](/docs/create-your-first-ai-gateway-using-workers-ai)
## View analytics
Now that your provider is connected to the AI Gateway, you can view analytics for requests going through your gateway.
Your AI Gateway dashboard shows metrics on requests, tokens, caching, errors, and cost. You can filter these metrics by time and provider-type.
To view analytics in the dashboard:
1. Log into the [Cloudflare dashboard](https://dash.cloudflare.com) and select your account.
2. Go to **AI** > **AI Gateway**.
3. Make sure you have your gateway selected.
> **Note**
> The cost metric is an estimation based on the number of tokens sent and received in requests. While this metric can help you monitor and predict cost trends, refer to your provider's dashboard for the most accurate cost details.
## Next steps
* Learn more about [caching](/docs/caching) for faster requests and cost savings and [rate limiting](/docs/rate-limiting) to control how your application scales.
* Explore how to specify model or provider [fallbacks](/docs/fallbacks) for resiliency.
* Learn how to use low-cost, open source models on [Workers AI](/docs/workers-ai) - our AI inference service.
`
  },
  {
    title: 'Header Glossary',
    description: 'AI Gateway supports a variety of headers to help you configure, customize, and manage your API requests.',
    content: `
# Header Glossary
AI Gateway supports a variety of headers to help you configure, customize, and manage your API requests. This page provides a complete list of all supported headers, along with a short description
| Term | Definition |
| - | - |
| cf-aig-backoff | Header to customize the backoff type for [request retries](/docs/request-handling/#request-retries) of a request. |
| cf-aig-cache-key | The [cf-aig-cache-key](/docs/caching/#custom-cache-key-cf-aig-cache-key) let you override the default cache key in order to precisely set the cacheability setting for any resource. |
| cf-aig-cache-status | [Status indicator for caching](/docs/caching/#default-configuration), showing if a request was served from cache. |
| cf-aig-cache-ttl | Specifies the [cache time-to-live for responses](/docs/caching/#cache-ttl-cf-aig-cache-ttl). |
| cf-aig-collect-log | The [cf-aig-collect-log](/docs/logging/#collect-logs-cf-aig-collect-log) header allows you to bypass the default log setting for the gateway. |
| cf-aig-custom-cost | Allows the [customization of request cost](/docs/custom-costs/#custom-cost) to reflect user-defined parameters. |
| cf-aig-event-id | [cf-aig-event-id](/docs/add-human-feedback-using-api/#3-retrieve-the-cf-aig-log-id) is a unique identifier for an event, used to trace specific events through the system. |
| cf-aig-log-id | The [cf-aig-log-id](/docs/add-human-feedback-using-api/#3-retrieve-the-cf-aig-log-id) is a unique identifier for the specific log entry to which you want to add feedback. |
| cf-aig-max-attempts | Header to customize the number of max attempts for [request retries](/docs/request-handling/#request-retries) of a request. |
| cf-aig-metadata | [Custom metadata](/docs/custom-metadata/)allows you to tag requests with user IDs or other identifiers, enabling better tracking and analysis of your requests. |
| cf-aig-request-timeout | Header to trigger a fallback provider based on a [predetermined response time](/docs/fallbacks/#request-timeouts) (measured in milliseconds). |
| cf-aig-retry-delay | Header to customize the retry delay for [request retries](/docs/request-handling/#request-retries) of a request. |
| cf-aig-skip-cache | Header to [bypass caching for a specific request](/docs/caching/#skip-cache-cf-aig-skip-cache). |
| cf-aig-step | [cf-aig-step](/docs/fallbacks/#response-headercf-aig-step) identifies the processing step in the AI Gateway flow for better tracking and debugging. |
| cf-cache-ttl | Deprecated: This header is replaced by \`cf-aig-cache-ttl\`. It specifies cache time-to-live. |
| cf-skip-cache | Deprecated: This header is replaced by \`cf-aig-skip-cache\`. It bypasses caching for a specific request. |
## Configuration hierarchy
Settings in AI Gateway can be configured at three levels: **Provider**, **Request**, and **Gateway**. Since the same settings can be configured in multiple locations, the following hierarchy determines which value is applied:
1. **Provider-level headers**: Relevant only when using the [Universal Endpoint](/docs/universal-endpoint), these headers take precedence over all other configurations.
2. **Request-level headers**: Apply if no provider-level headers are set.
3. **Gateway-level settings**: Act as the default if no headers are set at the provider or request levels.
This hierarchy ensures consistent behavior, prioritizing the most specific configurations. Use provider-level and request-level headers for more fine-tuned control, and gateway settings for general defaults.
`
  },
  {
    title: 'Guardrails',
    description: 'Guardrails help you deploy AI applications safely by intercepting and evaluating both user prompts and model responses for harmful content.',
    content: `
# Guardrails
Guardrails help you deploy AI applications safely by intercepting and evaluating both user prompts and model responses for harmful content. Acting as a proxy between your application and [model providers](/docs/model-providers) (such as OpenAI, Anthropic, DeepSeek, and others), AI Gateway's Guardrails ensure a consistent and secure experience across your entire AI ecosystem.
Guardrails proactively monitor interactions between users and AI models, giving you:
* **Consistent moderation**: Uniform moderation layer that works across models and providers.
* **Enhanced safety and user trust**: Proactively protect users from harmful or inappropriate interactions.
* **Flexibility and control over allowed content**: Specify which categories to monitor and choose between flagging or outright blocking.
* **Auditing and compliance capabilities**: Receive updates on evolving regulatory requirements with logs of user prompts, model responses, and enforced guardrails.
## How Guardrails work
AI Gateway inspects all interactions in real time by evaluating content against predefined safety parameters. Guardrails work by:
1. Intercepting interactions: AI Gateway proxies requests and responses, sitting between the user and the AI model.
2. Inspecting content:
   * User prompts: AI Gateway checks prompts against safety parameters (for example, violence, hate, or sexual content). Based on your settings, prompts can be flagged or blocked before reaching the model.
   * Model responses: Once processed, the AI model response is inspected. If hazardous content is detected, it can be flagged or blocked before being delivered to the user.
3. Applying actions: Depending on your configuration, flagged content is logged for review, while blocked content is prevented from proceeding.
## Related resource
* [Cloudflare Blog: Keep AI interactions secure and risk-free with Guardrails in AI Gateway](https://blog.cloudflare.com/guardrails-in-ai-gateway/)
`
  },
  {
    title: 'Integrations',
    content: `
# Integrations
Content for integrations will be added here.
`
  },
  {
    title: 'Observability',
    description: 'Observability is the practice of instrumenting systems to collect metrics, and logs enabling better monitoring, troubleshooting, and optimization of applications.',
    content: `
# Observability
Observability is the practice of instrumenting systems to collect metrics, and logs enabling better monitoring, troubleshooting, and optimization of applications.
* [Analytics](/docs/analytics)
* [Costs](/docs/costs)
* [Logging](/docs/logging)
`
  },
  {
    title: 'Model providers',
    description: "Here is a quick list of the providers we support:",
    content: `
# Model providers
Here is a quick list of the providers we support:
* [Amazon Bedrock](/docs/amazon-bedrock)
* [Anthropic](/docs/anthropic)
* [Azure OpenAI](/docs/azure-openai)
* [Cartesia](/docs/cartesia)
* [Cerebras](/docs/cerebras)
* [Cohere](/docs/cohere)
* [DeepSeek](/docs/deepseek)
* [ElevenLabs](/docs/elevenlabs)
* [Google AI Studio](/docs/google-ai-studio)
* [Google Vertex AI](/docs/google-vertex-ai)
* [Grok](/docs/grok)
* [Groq](/docs/groq)
* [HuggingFace](/docs/huggingface)
* [Mistral AI](/docs/mistral-ai)
* [OpenAI](/docs/openai)
* [OpenRouter](/docs/openrouter)
* [Perplexity](/docs/perplexity)
* [Replicate](/docs/replicate)
* [Workers AI](/docs/workers-ai)
`
  },
  {
    title: 'Platform',
    content: `
# Platform
* [Audit logs](/docs/audit-logs)
* [Limits](/docs/limits)
* [Pricing](/docs/pricing)
`
  },
  {
    title: 'Tutorials',
    description: 'View tutorials to help you get started with AI Gateway.',
    content: `
# Tutorials
View tutorials to help you get started with AI Gateway.
## Docs
| Name | Last Updated | Type | Difficulty |
| - | - | - | - |
| [AI Gateway Binding Methods](/docs/ai-gateway-binding-methods) | 4 months ago | 📝 Tutorial | |
| [Workers AI](/docs/workers-ai-integration) | 9 months ago | 📝 Tutorial | |
| [Create your first AI Gateway using Workers AI](/docs/create-your-first-ai-gateway-using-workers-ai) | 12 months ago | 📝 Tutorial | Beginner |
| [Deploy a Worker that connects to OpenAI via AI Gateway](/docs/deploy-a-worker-that-connects-to-openai-via-ai-gateway) | almost 2 years ago | 📝 Tutorial | Beginner |
`
  },
  {
    title: 'Universal Endpoint',
    description: 'You can use the Universal Endpoint to contact every provider.',
    content: `
# Universal Endpoint
You can use the Universal Endpoint to contact every provider.
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}
\`\`\`
AI Gateway offers multiple endpoints for each Gateway you create - one endpoint per provider, and one Universal Endpoint. The Universal Endpoint requires some adjusting to your schema, but supports additional features. Some of these features are, for example, retrying a request if it fails the first time, or configuring a [fallback model/provider](/docs/fallbacks).
You can use the Universal endpoint to contact every provider. The payload is expecting an array of message, and each message is an object with the following parameters:
* \`provider\` : the name of the provider you would like to direct this message to. Can be OpenAI, workers-ai, or any of our supported providers.
* \`endpoint\`: the pathname of the provider API you’re trying to reach. For example, on OpenAI it can be \`chat/completions\`, and for Workers AI this might be [\`@cf/meta/llama-3.1-8b-instruct\`](https://developers.cloudflare.com/workers-ai/models/llama-3.1-8b-instruct/). See more in the sections that are specific to [each provider](/docs/model-providers).
* \`authorization\`: the content of the Authorization HTTP Header that should be used when contacting this provider. This usually starts with 'Token' or 'Bearer'.
* \`query\`: the payload as the provider expects it in their official API.
## cURL example
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id} \\
  --header 'Content-Type: application/json' \\
  --data '[
  {
    "provider": "workers-ai",
    "endpoint": "@cf/meta/llama-3.1-8b-instruct",
    "headers": {
      "Authorization": "Bearer {cloudflare_token}",
      "Content-Type": "application/json"
    },
    "query": {
      "messages": [
        { "role": "system", "content": "You are a friendly assistant" },
        { "role": "user", "content": "What is Cloudflare?" }
      ]
    }
  },
  {
    "provider": "openai",
    "endpoint": "chat/completions",
    "headers": {
      "Authorization": "Bearer {open_ai_token}",
      "Content-Type": "application/json"
    },
    "query": {
      "model": "gpt-4o-mini",
      "stream": true,
      "messages": [
        { "role": "user", "content": "What is Cloudflare?" }
      ]
    }
  }
]'
\`\`\`
The above will send a request to Workers AI Inference API, if it fails it will proceed to OpenAI. You can add as many fallbacks as you need, just by adding another JSON in the array.
## WebSockets API beta
The Universal Endpoint can also be accessed via a [WebSockets API](/docs/websockets-api) which provides a single persistent connection, enabling continuous communication. This API supports all AI providers connected to AI Gateway, including those that do not natively support WebSockets.
## WebSockets example
\`\`\`javascript
import WebSocket from "ws";
const ws = new WebSocket(
  "wss://gateway.ai.cloudflare.com/v1/my-account-id/my-gateway/",
  {
    headers: { "cf-aig-authorization": "Bearer AI_GATEWAY_TOKEN" },
  },
);
ws.send(
  JSON.stringify({
    type: "universal.create",
    request: {
      eventId: "my-request",
      provider: "workers-ai",
      endpoint: "@cf/meta/llama-3.1-8b-instruct",
      headers: {
        Authorization: "Bearer WORKERS_AI_TOKEN",
        "Content-Type": "application/json",
      },
      query: { "prompt": "tell me a joke" },
    },
  }),
);
ws.on("message", function incoming(message) {
  console.log(message.toString());
});
\`\`\`
## Workers Binding example
* wrangler.jsonc
  \`\`\`jsonc
  { "ai": { "binding": "AI" } }
  \`\`\`
* wrangler.toml
  \`\`\`toml
  [ai]
  binding = "AI"
  \`\`\`
\`\`\`typescript
type Env = { AI: Ai; };
export default {
  async fetch(request: Request, env: Env) {
    return env.AI.gateway('my-gateway').run({
      provider: "workers-ai",
      endpoint: "@cf/meta/llama-3.1-8b-instruct",
      headers: { authorization: "Bearer my-api-token" },
      query: { prompt: "tell me a joke" },
    });
  },
};
\`\`\`
## Header configuration hierarchy
The Universal Endpoint allows you to set fallback models or providers and customize headers for each provider or request. You can configure headers at three levels:
1. **Provider level**: Headers specific to a particular provider.
2. **Request level**: Headers included in individual requests.
3. **Gateway settings**: Default headers configured in your gateway dashboard.
Since the same settings can be configured in multiple locations, AI Gateway applies a hierarchy to determine which configuration takes precedence:
* **Provider-level headers** override all other configurations.
* **Request-level headers** are used if no provider-level headers are set.
* **Gateway-level settings** are used only if no headers are configured at the provider or request levels.
This hierarchy ensures consistent behavior, prioritizing the most specific configurations. Use provider-level and request-level headers for fine-tuned control, and gateway settings for general defaults.
## Hierarchy example
This example demonstrates how headers set at different levels impact caching behavior:
* **Request-level header**: The \`cf-aig-cache-ttl\` is set to \`3600\` seconds, applying this caching duration to the request by default.
* **Provider-level header**: For the fallback provider (OpenAI), \`cf-aig-cache-ttl\` is explicitly set to \`0\` seconds, overriding the request-level header and disabling caching for responses when OpenAI is used as the provider.
This shows how provider-level headers take precedence over request-level headers, allowing for granular control of caching behavior.
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id} \\
  --header 'Content-Type: application/json' \\
  --header 'cf-aig-cache-ttl: 3600' \\
  --data '[
    {
      "provider": "workers-ai",
      "endpoint": "@cf/meta/llama-3.1-8b-instruct",
      "headers": {
        "Authorization": "Bearer {cloudflare_token}",
        "Content-Type": "application/json"
      },
      "query": {
        "messages": [
          { "role": "system", "content": "You are a friendly assistant" },
          { "role": "user", "content": "What is Cloudflare?" }
        ]
      }
    },
    {
      "provider": "openai",
      "endpoint": "chat/completions",
      "headers": {
        "Authorization": "Bearer {open_ai_token}",
        "Content-Type": "application/json",
        "cf-aig-cache-ttl": "0"
      },
      "query": {
        "model": "gpt-4o-mini",
        "stream": true,
        "messages": [
          { "role": "user", "content": "What is Cloudflare?" }
        ]
      }
    }
  ]'
\`\`\`
`
  },
  {
    title: 'WebSockets API',
    description: "The AI Gateway WebSockets API provides a persistent connection for AI interactions, eliminating repeated handshakes and reducing latency.",
    content: `
# WebSockets API
The AI Gateway WebSockets API provides a persistent connection for AI interactions, eliminating repeated handshakes and reducing latency. This API is divided into two categories:
* **Realtime APIs** - Designed for AI providers that offer low-latency, multimodal interactions over WebSockets.
* **Non-Realtime APIs** - Supports standard WebSocket communication for AI providers, including those that do not natively support WebSockets.
## When to use WebSockets
WebSockets are long-lived TCP connections that enable bi-directional, real-time and non realtime communication between client and server. Unlike HTTP connections, which require repeated handshakes for each request, WebSockets maintain the connection, supporting continuous data exchange with reduced overhead. WebSockets are ideal for applications needing low-latency, real-time data, such as voice assistants.
## Key benefits
* **Reduced overhead**: Avoid overhead of repeated handshakes and TLS negotiations by maintaining a single, persistent connection.
* **Provider compatibility**: Works with all AI providers in AI Gateway. Even if your chosen provider does not support WebSockets, Cloudflare handles it for you, managing the requests to your preferred AI provider.
## Key differences
| Feature | Realtime APIs | Non-Realtime APIs |
| - | - | - |
| **Purpose** | Enables real-time, multimodal AI interactions for providers that offer dedicated WebSocket endpoints. | Supports WebSocket-based AI interactions with providers that do not natively support WebSockets. |
| **Use Case** | Streaming responses for voice, video, and live interactions. | Text-based queries and responses, such as LLM requests. |
| **AI Provider Support** | [Limited to providers offering real-time WebSocket APIs.](/docs/realtime-websockets-api/#supported-providers) | [All AI providers in AI Gateway.](/docs/model-providers) |
| **Streaming Support** | Providers natively support real-time data streaming. | AI Gateway handles streaming via WebSockets. |
For details on implementation, refer to the next sections:
* [Realtime WebSockets API](/docs/realtime-websockets-api)
* [Non-Realtime WebSockets API](/docs/non-realtime-websockets-api)
`
  },
  {
    title: 'Authentication',
    description: 'Add security by requiring a valid authorization token for each request.',
    content: `
# Authentication
Using an Authenticated Gateway in AI Gateway adds security by requiring a valid authorization token for each request. This feature is especially useful when storing logs, as it prevents unauthorized access and protects against invalid requests that can inflate log storage usage and make it harder to find the data you need. With Authenticated Gateway enabled, only requests with the correct token are processed.
> **Note**
> We recommend enabling Authenticated Gateway when opting to store logs with AI Gateway.
If Authenticated Gateway is enabled but a request does not include the required \`cf-aig-authorization\` header, the request will fail. This setting ensures that only verified requests pass through the gateway. To bypass the need for the \`cf-aig-authorization\` header, make sure to disable Authenticated Gateway.
## Setting up Authenticated Gateway using the Dashboard
1. Go to the Settings for the specific gateway you want to enable authentication for.
2. Select **Create authentication token** to generate a custom token with the required \`Run\` permissions. Be sure to securely save this token, as it will not be displayed again.
3. Include the \`cf-aig-authorization\` header with your API token in each request for this gateway.
4. Return to the settings page and toggle on Authenticated Gateway.
## Example requests with OpenAI
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai/chat/completions \\
  --header 'cf-aig-authorization: Bearer {CF_AIG_TOKEN}' \\
  --header 'Authorization: Bearer OPENAI_TOKEN' \\
  --header 'Content-Type: application/json' \\
  --data '{"model": "gpt-3.5-turbo", "messages": [{"role": "user", "content": "What is Cloudflare?"}]}'
\`\`\`
Using the OpenAI SDK:
\`\`\`javascript
import OpenAI from "openai";
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://gateway.ai.cloudflare.com/v1/account-id/gateway/openai",
  defaultHeaders: {
    "cf-aig-authorization": \`Bearer {token}\`,
  },
});
\`\`\`
## Example requests with the Vercel AI SDK
\`\`\`javascript
import { createOpenAI } from "@ai-sdk/openai";
const openai = createOpenAI({
  baseURL: "https://gateway.ai.cloudflare.com/v1/account-id/gateway/openai",
  headers: {
    "cf-aig-authorization": \`Bearer {token}\`,
  },
});
\`\`\`
## Expected behavior
The following table outlines gateway behavior based on the authentication settings and header status:
| Authentication Setting | Header Info | Gateway State | Response |
| - | - | - | - |
| On | Header present | Authenticated gateway | Request succeeds |
| On | No header | Error | Request fails due to missing authorization |
| Off | Header present | Unauthenticated gateway | Request succeeds |
| Off | No header | Unauthenticated gateway | Request succeeds |
`
  },
  {
    title: 'Caching',
    description: 'Override caching settings on a per-request basis.',
    content: `
# Caching
AI Gateway can cache responses from your AI model providers, serving them directly from Cloudflare's cache for identical requests.
## Benefits of Using Caching
* **Reduced Latency:** Serve responses faster to your users by avoiding a round trip to the origin AI provider for repeated requests.
* **Cost Savings:** Minimize the number of paid requests made to your AI provider, especially for frequently accessed or non-dynamic content.
* **Increased Throughput:** Offload repetitive requests from your AI provider, allowing it to handle unique requests more efficiently.
> **Note**
> Currently caching is supported only for text and image responses, and it applies only to identical requests.
This configuration benefits use cases with limited prompt options. For example, a support bot that asks "How can I help you?" and lets the user select an answer from a limited set of options works well with the current caching configuration. We plan on adding semantic search for caching in the future to improve cache hit rates.
## Default configuration
* **Dashboard**
  To set the default caching configuration in the dashboard:
  1. Log into the [Cloudflare dashboard](https://dash.cloudflare.com/) and select your account.
  2. Select **AI** > **AI Gateway**.
  3. Select **Settings**.
  4. Enable **Cache Responses**.
  5. Change the default caching to whatever value you prefer.
* **API**
  To set the default caching configuration using the API:
  1. [Create an API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) with the following permissions:
     * \`AI Gateway - Read\`
     * \`AI Gateway - Edit\`
  2. Get your [Account ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/).
  3. Using that API token and Account ID, send a [\`POST\` request](https://developers.cloudflare.com/api/resources/ai_gateway/methods/create/) to create a new Gateway and include a value for the \`cache_ttl\`.
This caching behavior will be uniformly applied to all requests that support caching. If you need to modify the cache settings for specific requests, you have the flexibility to override this setting on a per-request basis.
To check whether a response comes from cache or not, **cf-aig-cache-status** will be designated as \`HIT\` or \`MISS\`.
## Per-request caching
While your gateway's default cache settings provide a good baseline, you might need more granular control. These situations could be data freshness, content with varying lifespans, or dynamic or personalized responses.
To address these needs, AI Gateway allows you to override default cache behaviors on a per-request basis using specific HTTP headers. This gives you the precision to optimize caching for individual API calls.
The following headers allow you to define this per-request cache behavior:
> **Note**
> The following headers have been updated to new names, though the old headers will still function. We recommend updating to the new headers to ensure future compatibility:
> \`cf-cache-ttl\` is now \`cf-aig-cache-ttl\`
> \`cf-skip-cache\` is now \`cf-aig-skip-cache\`
### Skip cache (cf-aig-skip-cache)
Skip cache refers to bypassing the cache and fetching the request directly from the original provider, without utilizing any cached copy.
You can use the header **cf-aig-skip-cache** to bypass the cached version of the request.
As an example, when submitting a request to OpenAI, include the header in the following manner:
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai/chat/completions \\
  --header "Authorization: Bearer $TOKEN" \\
  --header 'Content-Type: application/json' \\
  --header 'cf-aig-skip-cache: true' \\
  --data ' {
        "model": "gpt-4o-mini",
        "messages": [
          {
            "role": "user",
            "content": "how to build a wooden spoon in 3 short steps? give as short as answer as possible"
          }
        ]
      }
'
\`\`\`
### Cache TTL (cf-aig-cache-ttl)
Cache TTL, or Time To Live, is the duration a cached request remains valid before it expires and is refreshed from the original source. You can use **cf-aig-cache-ttl** to set the desired caching duration in seconds. The minimum TTL is 60 seconds and the maximum TTL is one month.
For example, if you set a TTL of one hour, it means that a request is kept in the cache for an hour. Within that hour, an identical request will be served from the cache instead of the original API. After an hour, the cache expires and the request will go to the original API for a fresh response, and that response will repopulate the cache for the next hour.
As an example, when submitting a request to OpenAI, include the header in the following manner:
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai/chat/completions \\
  --header "Authorization: Bearer $TOKEN" \\
  --header 'Content-Type: application/json' \\
  --header 'cf-aig-cache-ttl: 3600' \\
  --data ' {
        "model": "gpt-4o-mini",
        "messages": [
          {
            "role": "user",
            "content": "how to build a wooden spoon in 3 short steps? give as short as answer as possible"
          }
        ]
      }
'
\`\`\`
### Custom cache key (cf-aig-cache-key)
Custom cache keys let you override the default cache key in order to precisely set the cacheability setting for any resource. To override the default cache key, you can use the header **cf-aig-cache-key**.
When you use the **cf-aig-cache-key** header for the first time, you will receive a response from the provider. Subsequent requests with the same header will return the cached response. If the **cf-aig-cache-ttl** header is used, responses will be cached according to the specified Cache Time To Live. Otherwise, responses will be cached according to the cache settings in the dashboard. If caching is not enabled for the gateway, responses will be cached for 5 minutes by default.
As an example, when submitting a request to OpenAI, include the header in the following manner:
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai/chat/completions \\
  --header 'Authorization: Bearer {openai_token}' \\
  --header 'Content-Type: application/json' \\
  --header 'cf-aig-cache-key: responseA' \\
  --data ' {
        "model": "gpt-4o-mini",
        "messages": [
          {
            "role": "user",
            "content": "how to build a wooden spoon in 3 short steps? give as short as answer as possible"
          }
        ]
      }
'
\`\`\`
> **AI Gateway caching behavior**
> Cache in AI Gateway is volatile. If two identical requests are sent simultaneously, the first request may not cache in time for the second request to use it, which may result in the second request retrieving data from the original source.
`
  },
  {
    title: 'Custom costs',
    description: 'Override default or public model costs on a per-request basis.',
    content: `
# Custom costs
AI Gateway allows you to set custom costs at the request level. By using this feature, the cost metrics can accurately reflect your unique pricing, overriding the default or public model costs.
> **Note**
> Custom costs will only apply to requests that pass tokens in their response. Requests without token information will not have costs calculated.
## Custom cost
To add custom costs to your API requests, use the \`cf-aig-custom-cost\` header. This header enables you to specify the cost per token for both input (tokens sent) and output (tokens received).
* **per_token_in**: The negotiated input token cost (per token).
* **per_token_out**: The negotiated output token cost (per token).
There is no limit to the number of decimal places you can include, ensuring precise cost calculations, regardless of how small the values are.
Custom costs will appear in the logs with an underline, making it easy to identify when custom pricing has been applied.
In this example, if you have a negotiated price of $1 per million input tokens and $2 per million output tokens, include the \`cf-aig-custom-cost\` header as shown below.
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai/chat/completions \\
  --header "Authorization: Bearer $TOKEN" \\
  --header 'Content-Type: application/json' \\
  --header 'cf-aig-custom-cost: {"per_token_in":0.000001,"per_token_out":0.000002}' \\
  --data ' {
        "model": "gpt-4o-mini",
        "messages": [
          {
            "role": "user",
            "content": "When is Cloudflare’s Birthday Week?"
          }
        ]
      }'
\`\`\`
> **Note**
> If a response is served from cache (cache hit), the cost is always \`0\`, even if you specified a custom cost. Custom costs only apply when the request reaches the model provider.
`
  },
  {
    title: 'Custom metadata',
    description: 'Custom metadata in AI Gateway allows you to tag requests with user IDs or other identifiers, enabling better tracking and analysis of your requests.',
    content: `
# Custom metadata
Custom metadata in AI Gateway allows you to tag requests with user IDs or other identifiers, enabling better tracking and analysis of your requests. Metadata values can be strings, numbers, or booleans, and will appear in your logs, making it easy to search and filter through your data.
## Key Features
* **Custom Tagging**: Add user IDs, team names, test indicators, and other relevant information to your requests.
* **Enhanced Logging**: Metadata appears in your logs, allowing for detailed inspection and troubleshooting.
* **Search and Filter**: Use metadata to efficiently search and filter through logged requests.
> **Note**
> AI Gateway allows you to pass up to five custom metadata entries per request. If more than five entries are provided, only the first five will be saved; additional entries will be ignored. Ensure your custom metadata is limited to five entries to avoid unprocessed or lost data.
## Supported Metadata Types
* String
* Number
* Boolean
> **Note**
> Objects are not supported as metadata values.
## Implementations
### Using cURL
To include custom metadata in your request using cURL:
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai/chat/completions \\
  --header 'Authorization: Bearer {api_token}' \\
  --header 'Content-Type: application/json' \\
  --header 'cf-aig-metadata: {"team": "AI", "user": 12345, "test":true}' \\
  --data '{"model": "gpt-4o", "messages": [{"role": "user", "content": "What should I eat for lunch?"}]}'
\`\`\`
### Using SDK
To include custom metadata in your request using the OpenAI SDK:
\`\`\`javascript
import OpenAI from "openai";
export default {
 async fetch(request, env, ctx) {
   const openai = new OpenAI({
     apiKey: env.OPENAI_API_KEY,
     baseURL: "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai",
   });
   try {
     const chatCompletion = await openai.chat.completions.create(
       {
         model: "gpt-4o",
         messages: [{ role: "user", content: "What should I eat for lunch?" }],
         max_tokens: 50,
       },
       {
         headers: {
           "cf-aig-metadata": JSON.stringify({
             user: "JaneDoe",
             team: 12345,
             test: true
           }),
         },
       }
     );
     const response = chatCompletion.choices[0].message;
     return new Response(JSON.stringify(response));
   } catch (e) {
     console.log(e);
     return new Response(e);
   }
 },
};
\`\`\`
### Using Binding
To include custom metadata in your request using [Bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/):
\`\`\`javascript
export default {
 async fetch(request, env, ctx) {
   const aiResp = await env.AI.run(
       '@cf/mistral/mistral-7b-instruct-v0.1',
       { prompt: 'What should I eat for lunch?' },
       { gateway: { id: 'gateway_id', metadata: { "team": "AI", "user": 12345, "test": true} } }
   );
   return new Response(aiResp);
 },
};
\`\`\`
`
  },
  {
    title: 'Fallbacks',
    description: 'Specify model or provider fallbacks with your Universal endpoint to handle request failures and ensure reliability.',
    content: `
# Fallbacks
Specify model or provider fallbacks with your [Universal endpoint](/docs/universal-endpoint) to handle request failures and ensure reliability.
Cloudflare can trigger your fallback provider in response to [request errors](#request-failures) or [predetermined request timeouts](/docs/request-handling#request-timeouts). The [response header \`cf-aig-step\`](#response-headercf-aig-step) indicates which step successfully processed the request.
## Request failures
By default, Cloudflare triggers your fallback if a model request returns an error.
### Example
In the following example, a request first goes to the [Workers AI](https://developers.cloudflare.com/workers-ai/) Inference API. If the request fails, it falls back to OpenAI. The response header \`cf-aig-step\` indicates which provider successfully processed the request.
1. Sends a request to Workers AI Inference API.
2. If that request fails, proceeds to OpenAI.
You can add as many fallbacks as you need, just by adding another object in the array.
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id} \\
  --header 'Content-Type: application/json' \\
  --data '[
  {
    "provider": "workers-ai",
    "endpoint": "@cf/meta/llama-3.1-8b-instruct",
    "headers": {
      "Authorization": "Bearer {cloudflare_token}",
      "Content-Type": "application/json"
    },
    "query": {
      "messages": [
        { "role": "system", "content": "You are a friendly assistant" },
        { "role": "user", "content": "What is Cloudflare?" }
      ]
    }
  },
  {
    "provider": "openai",
    "endpoint": "chat/completions",
    "headers": {
      "Authorization": "Bearer {open_ai_token}",
      "Content-Type": "application/json"
    },
    "query": {
      "model": "gpt-4o-mini",
      "stream": true,
      "messages": [
        { "role": "user", "content": "What is Cloudflare?" }
      ]
    }
  }
]'
\`\`\`
## Response header(cf-aig-step)
When using the [Universal endpoint](/docs/universal-endpoint) with fallbacks, the response header \`cf-aig-step\` indicates which model successfully processed the request by returning the step number. This header provides visibility into whether a fallback was triggered and which model ultimately processed the response.
* \`cf-aig-step:0\` – The first (primary) model was used successfully.
* \`cf-aig-step:1\` – The request fell back to the second model.
* \`cf-aig-step:2\` – The request fell back to the third model.
* Subsequent steps – Each fallback increments the step number by 1.
`
  },
  {
    title: 'Manage gateways',
    description: 'You have several different options for managing an AI Gateway.',
    content: `
# Manage gateways
You have several different options for managing an AI Gateway.
## Create gateway
* **Dashboard**
  To set up an AI Gateway in the dashboard:
  1. Log into the [Cloudflare dashboard](https://dash.cloudflare.com/) and select your account.
  2. Go to **AI** > **AI Gateway**.
  3. Select **Create Gateway**.
  4. Enter your **Gateway name**. Note: Gateway name has a 64 character limit.
  5. Select **Create**.
* **API**
  To set up an AI Gateway using the API:
  1. [Create an API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) with the following permissions:
     * \`AI Gateway - Read\`
     * \`AI Gateway - Edit\`
  2. Get your [Account ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/).
  3. Using that API token and Account ID, send a [\`POST\` request](https://developers.cloudflare.com/api/resources/ai_gateway/methods/create/) to the Cloudflare API.
## Edit gateway
* **Dashboard**
  To edit an AI Gateway in the dashboard:
  1. Log into the [Cloudflare dashboard](https://dash.cloudflare.com/) and select your account.
  2. Go to **AI** > **AI Gateway**.
  3. Select your gateway.
  4. Go to **Settings** and update as needed.
* **API**
  To edit an AI Gateway, send a [\`PUT\` request](https://developers.cloudflare.com/api/resources/ai_gateway/methods/update/) to the Cloudflare API.
> **Note**
> For more details about what settings are available for editing, refer to [Configuration](/docs/configuration).
## Delete gateway
Deleting your gateway is permanent and can not be undone.
* **Dashboard**
  To delete an AI Gateway in the dashboard:
  1. Log into the [Cloudflare dashboard](https://dash.cloudflare.com/) and select your account.
  2. Go to **AI** > **AI Gateway**.
  3. Select your gateway from the list of available options.
  4. Go to **Settings**.
  5. For **Delete Gateway**, select **Delete** (and confirm your deletion).
* **API**
  To delete an AI Gateway, send a [\`DELETE\` request](https://developers.cloudflare.com/api/resources/ai_gateway/methods/delete/) to the Cloudflare API.
`
  },
  {
    title: 'Rate limiting',
    description: 'Rate limiting controls the traffic that reaches your application, which prevents expensive bills and suspicious activity.',
    content: `
# Rate limiting
Rate limiting controls the traffic that reaches your application, which prevents expensive bills and suspicious activity.
## Parameters
You can define rate limits as the number of requests that get sent in a specific time frame. For example, you can limit your application to 100 requests per 60 seconds.
You can also select if you would like a **fixed** or **sliding** rate limiting technique. With rate limiting, we allow a certain number of requests within a window of time. For example, if it is a fixed rate, the window is based on time, so there would be no more than \`x\` requests in a ten minute window. If it is a sliding rate, there would be no more than \`x\` requests in the last ten minutes.
To illustrate this, let us say you had a limit of ten requests per ten minutes, starting at 12:00. So the fixed window is 12:00-12:10, 12:10-12:20, and so on. If you sent ten requests at 12:09 and ten requests at 12:11, all 20 requests would be successful in a fixed window strategy. However, they would fail in a sliding window strategy since there were more than ten requests in the last ten minutes.
## Handling rate limits
When your requests exceed the allowed rate, you will encounter rate limiting. This means the server will respond with a \`429 Too Many Requests\` status code and your request will not be processed.
## Default configuration
* **Dashboard**
  To set the default rate limiting configuration in the dashboard:
  1. Log into the [Cloudflare dashboard](https://dash.cloudflare.com/) and select your account.
  2. Go to **AI** > **AI Gateway**.
  3. Go to **Settings**.
  4. Enable **Rate-limiting**.
  5. Adjust the rate, time period, and rate limiting method as desired.
* **API**
  To set the default rate limiting configuration using the API:
  1. [Create an API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) with the following permissions:
     * \`AI Gateway - Read\`
     * \`AI Gateway - Edit\`
  2. Get your [Account ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/).
  3. Using that API token and Account ID, send a [\`POST\` request](https://developers.cloudflare.com/api/resources/ai_gateway/methods/create/) to create a new Gateway and include a value for the \`rate_limiting_interval\`, \`rate_limiting_limit\`, and \`rate_limiting_technique\`.
This rate limiting behavior will be uniformly applied to all requests for that gateway.
`
  },
  {
    title: 'Request handling',
    description: 'Your AI gateway supports different strategies for handling requests to providers, which allows you to manage AI interactions effectively and ensure your applications remain responsive and reliable.',
    content: `
# Request handling
Your AI gateway supports different strategies for handling requests to providers, which allows you to manage AI interactions effectively and ensure your applications remain responsive and reliable.
## Request timeouts
A request timeout allows you to trigger fallbacks or a retry if a provider takes too long to respond.
These timeouts help:
* Improve user experience, by preventing users from waiting too long for a response
* Proactively handle errors, by detecting unresponsive providers and triggering a fallback option
Request timeouts can be set on a Universal Endpoint or directly on a request to any provider.
### Definitions
A timeout is set in milliseconds. Additionally, the timeout is based on when the first part of the response comes back. As long as the first part of the response returns within the specified timeframe - such as when streaming a response - your gateway will wait for the response.
### Configuration
#### Universal Endpoint
If set on a [Universal Endpoint](/docs/universal-endpoint), a request timeout specifies the timeout duration for requests and triggers a fallback.
For a Universal Endpoint, configure the timeout value by setting a \`requestTimeout\` property within the provider-specific \`config\` object. Each provider can have a different \`requestTimeout\` value for granular customization.
\`\`\`bash
curl 'https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}' \\
  --header 'Content-Type: application/json' \\
  --data '[
    {
        "provider": "workers-ai",
        "endpoint": "@cf/meta/llama-3.1-8b-instruct",
        "headers": {
            "Authorization": "Bearer {cloudflare_token}",
            "Content-Type": "application/json"
        },
        "config": { "requestTimeout": 1000 },
        "query": { "messages": [ /* ... */ ] }
    },
    {
        "provider": "workers-ai",
        "endpoint": "@cf/meta/llama-3.1-8b-instruct-fast",
        "headers": {
            "Authorization": "Bearer {cloudflare_token}",
            "Content-Type": "application/json"
        },
        "query": { "messages": [ /* ... */ ] },
        "config": { "requestTimeout": 3000 },
    }
]'
\`\`\`
#### Direct provider
If set on a [provider](/docs/model-providers) request, request timeout specifies the timeout duration for a request and - if exceeded - returns an error.
For a provider-specific endpoint, configure the timeout value by adding a \`cf-aig-request-timeout\` header.
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/workers-ai/@cf/meta/llama-3.1-8b-instruct \\
 --header 'Authorization: Bearer {cf_api_token}' \\
 --header 'Content-Type: application/json' \\
 --header 'cf-aig-request-timeout: 5000' \\
 --data '{"prompt": "What is Cloudflare?"}'
\`\`\`
***
## Request retries
AI Gateway also supports automatic retries for failed requests, with a maximum of five retry attempts.
This feature improves your application's resiliency, ensuring you can recover from temporary issues without manual intervention.
Request timeouts can be set on a Universal Endpoint or directly on a request to any provider.
### Definitions
With request retries, you can adjust a combination of three properties:
* Number of attempts (maximum of 5 tries)
* How long before retrying (in milliseconds, maximum of 5 seconds)
* Backoff method (constant, linear, or exponential)
On the final retry attempt, your gateway will wait until the request completes, regardless of how long it takes.
### Configuration
#### Universal endpoint
If set on a [Universal Endpoint](/docs/universal-endpoint), a request retry will automatically retry failed requests up to five times before triggering any configured fallbacks.
For a Universal Endpoint, configure the retry settings with the following properties in the provider-specific \`config\`:
\`\`\`json
config:{
  maxAttempts?: number;
  retryDelay?: number;
  backoff?: "constant" | "linear" | "exponential";
}
\`\`\`
As with the [request timeout](/docs/request-handling#universal-endpoint), each provider can have a different retry settings for granular customization.
\`\`\`bash
curl 'https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}' \\
  --header 'Content-Type: application/json' \\
  --data '[
    {
        "provider": "workers-ai",
        "endpoint": "@cf/meta/llama-3.1-8b-instruct",
        "headers": { /* ... */ },
        "config": {
            "maxAttempts": 2,
            "retryDelay": 1000,
            "backoff": "constant"
        },
        "query": { "messages": [ /* ... */ ] }
    },
    {
        "provider": "workers-ai",
        "endpoint": "@cf/meta/llama-3.1-8b-instruct-fast",
        "headers": { /* ... */ },
        "query": { "messages": [ /* ... */ ] },
        "config": {
            "maxAttempts": 4,
            "retryDelay": 1000,
            "backoff": "exponential"
        },
    }
]'
\`\`\`
#### Direct provider
If set on a [provider](/docs/model-providers) request, a request retry will automatically retry failed requests up to five times. On the final retry attempt, your gateway will wait until the request completes, regardless of how long it takes.
For a provider-specific endpoint, configure the retry settings by adding different header values:
* \`cf-aig-max-attempts\` (number)
* \`cf-aig-retry-delay\` (number)
* \`cf-aig-backoff\` ("constant" | "linear" | "exponential)
`
  },
  {
    title: 'Add Human Feedback using Dashboard',
    description: 'Human feedback is a valuable metric to assess the performance of your AI models.',
    content: `
# Add Human Feedback using Dashboard
Human feedback is a valuable metric to assess the performance of your AI models. By incorporating human feedback, you can gain deeper insights into how the model's responses are perceived and how well it performs from a user-centric perspective. This feedback can then be used in evaluations to calculate performance metrics, driving optimization and ultimately enhancing the reliability, accuracy, and efficiency of your AI application.
Human feedback measures the performance of your dataset based on direct human input. The metric is calculated as the percentage of positive feedback (thumbs up) given on logs, which are annotated in the Logs tab of the Cloudflare dashboard. This feedback helps refine model performance by considering real-world evaluations of its output.
This tutorial will guide you through the process of adding human feedback to your evaluations in AI Gateway using the [Cloudflare dashboard](https://dash.cloudflare.com/).
On the next guide, you can [learn how to add human feedback via the API](/docs/add-human-feedback-using-api).
## 1. Log in to the dashboard
1. Log into the [Cloudflare dashboard](https://dash.cloudflare.com/) and select your account.
2. Go to **AI** > **AI Gateway**.
## 2. Access the Logs tab
1. Go to **Logs**.
2. The Logs tab displays all logs associated with your datasets. These logs show key information, including:
   * Timestamp: When the interaction occurred.
   * Status: Whether the request was successful, cached, or failed.
   * Model: The model used in the request.
   * Tokens: The number of tokens consumed by the response.
   * Cost: The cost based on token usage.
   * Duration: The time taken to complete the response.
   * Feedback: Where you can provide human feedback on each log.
## 3. Provide human feedback
1. Click on the log entry you want to review. This expands the log, allowing you to see more detailed information.
2. In the expanded log, you can view additional details such as:
   * The user prompt.
   * The model response.
   * HTTP response details.
   * Endpoint information.
3. You will see two icons:
   * Thumbs up: Indicates positive feedback.
   * Thumbs down: Indicates negative feedback.
4. Click either the thumbs up or thumbs down icon based on how you rate the model response for that particular log entry.
## 4. Evaluate human feedback
After providing feedback on your logs, it becomes a part of the evaluation process.
When you run an evaluation (as outlined in the [Set Up Evaluations](/docs/set-up-evaluations) guide), the human feedback metric will be calculated based on the percentage of logs that received thumbs-up feedback.
> **Note**
> You need to select human feedback as an evaluator to receive its metrics.
## 5. Review results
After running the evaluation, review the results on the Evaluations tab. You will be able to see the performance of the model based on cost, speed, and now human feedback, represented as the percentage of positive feedback (thumbs up).
The human feedback score is displayed as a percentage, showing the distribution of positively rated responses from the database.
For more information on running evaluations, refer to the documentation [Set Up Evaluations](/docs/set-up-evaluations).
`
  },
  {
    title: 'Add Human Feedback using API',
    description: 'This guide will walk you through the steps of adding human feedback to an AI Gateway request using the Cloudflare API.',
    content: `
# Add Human Feedback using API
This guide will walk you through the steps of adding human feedback to an AI Gateway request using the Cloudflare API. You will learn how to retrieve the relevant request logs, and submit feedback using the API.
If you prefer to add human feedback via the dashboard, refer to [Add Human Feedback using Dashboard](/docs/add-human-feedback-using-dashboard).
## 1. Create an API Token
1. [Create an API token](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/) with the following permissions:
   * \`AI Gateway - Read\`
   * \`AI Gateway - Edit\`
2. Get your [Account ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/).
3. Using that API token and Account ID, send a [\`POST\` request](https://developers.cloudflare.com/api/resources/ai_gateway/methods/create/) to the Cloudflare API.
## 2. Retrieve the \`cf-aig-log-id\`
The \`cf-aig-log-id\` is a unique identifier for the specific log entry to which you want to add feedback. Below are two methods to obtain this identifier.
### Method 1: Locate the \`cf-aig-log-id\` in the request response
This method allows you to directly find the \`cf-aig-log-id\` within the header of the response returned by the AI Gateway. This is the most straightforward approach if you have access to the original API response.
The steps below outline how to do this.
1. **Make a Request to the AI Gateway**: This could be a request your application sends to the AI Gateway. Once the request is made, the response will contain various pieces of metadata.
2. **Check the Response Headers**: The response will include a header named \`cf-aig-log-id\`. This is the identifier you will need to submit feedback.
In the example below, the \`cf-aig-log-id\` is \`01JADMCQQQBWH3NXZ5GCRN98DP\`.
\`\`\`json
{
  "status": "success",
  "headers": {
    "cf-aig-log-id": "01JADMCQQQBWH3NXZ5GCRN98DP"
  },
  "data": {
    "response": "Sample response data"
  }
}
\`\`\`
### Method 2: Retrieve the \`cf-aig-log-id\` via API (GET request)
If you do not have the \`cf-aig-log-id\` in the response body or you need to access it after the fact, you are able to retrieve it by querying the logs using the [Cloudflare API](https://developers.cloudflare.com/api/resources/ai_gateway/subresources/logs/methods/list/).
Send a \`GET\` request to get a list of logs and then find a specific ID.
> **Required API token permissions**
> At least one of the following [token permissions](https://developers.cloudflare.com/fundamentals/api/reference/permissions/) is required:
> * \`AI Gateway Write\`
> * \`AI Gateway Read\`
\`\`\`bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/ai-gateway/gateways/$GATEWAY_ID/logs" \\
  --request GET \\
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
\`\`\`
### Method 3: Retrieve the \`cf-aig-log-id\` via a binding
You can also retrieve the \`cf-aig-log-id\` using a binding, which streamlines the process. Here's how to retrieve the log ID directly:
\`\`\`js
const resp = await env.AI.run(
  "@cf/meta/llama-3-8b-instruct",
  {
    prompt: "tell me a joke",
  },
  {
    gateway: {
      id: "my_gateway_id",
    },
  },
);
const myLogId = env.AI.aiGatewayLogId;
\`\`\`
> **Note**: The \`aiGatewayLogId\` property, will only hold the last inference call log id.
## 3. Submit feedback via PATCH request
Once you have both the API token and the \`cf-aig-log-id\`, you can send a PATCH request to submit feedback.
> **Required API token permissions**
> At least one of the following [token permissions](https://developers.cloudflare.com/fundamentals/api/reference/permissions/) is required:
> * \`AI Gateway Write\`
\`\`\`bash
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/ai-gateway/gateways/$GATEWAY_ID/logs/$ID" \\
  --request PATCH \\
  --header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \\
  --json '{
    "feedback": 1
  }'
\`\`\`
If you had negative feedback, adjust the body of the request to be \`-1\`.
## 4. Verify the feedback submission
You can verify the feedback submission in two ways:
* **Through the [Cloudflare dashboard](https://dash.cloudflare.com)**: check the updated feedback on the AI Gateway interface.
* **Through the API**: Send another GET request to retrieve the updated log entry and confirm the feedback has been recorded.
`
  },
  {
    title: 'Add human feedback using Worker Bindings',
    description: 'This guide explains how to provide human feedback for AI Gateway evaluations using Worker bindings.',
    content: `
# Add human feedback using Worker Bindings
This guide explains how to provide human feedback for AI Gateway evaluations using Worker bindings.
## 1. Run an AI Evaluation
Start by sending a prompt to the AI model through your AI Gateway.
\`\`\`javascript
const resp = await env.AI.run(
  "@cf/meta/llama-3.1-8b-instruct",
  {
    prompt: "tell me a joke",
  },
  {
    gateway: {
      id: "my-gateway",
    },
  },
);
const myLogId = env.AI.aiGatewayLogId;
\`\`\`
Let the user interact with or evaluate the AI response. This interaction will inform the feedback you send back to the AI Gateway.
## 2. Send Human Feedback
Use the [\`patchLog()\`](/docs/ai-gateway-binding-methods/#31-patchlog-send-feedback) method to provide feedback for the AI evaluation.
\`\`\`javascript
await env.AI.gateway("my-gateway").patchLog(myLogId, {
  feedback: 1, // all fields are optional; set values that fit your use case
  score: 100,
  metadata: {
    user: "123", // Optional metadata to provide additional context
  },
});
\`\`\`
## Feedback parameters explanation
* \`feedback\`: is either \`-1\` for negative or \`1\` to positive, \`0\` is considered not evaluated.
* \`score\`: A number between 0 and 100.
* \`metadata\`: An object containing additional contextual information.
### patchLog: Send Feedback
The \`patchLog\` method allows you to send feedback, score, and metadata for a specific log ID. All object properties are optional, so you can include any combination of the parameters:
\`\`\`javascript
gateway.patchLog("my-log-id", {
  feedback: 1,
  score: 100,
  metadata: {
    user: "123",
  },
});
\`\`\`
Returns: \`Promise<void>\` (Make sure to \`await\` the request.)
`
  },
  {
    title: 'Set up Evaluations',
    description: 'This guide walks you through the process of setting up an evaluation in AI Gateway.',
    content: `
# Set up Evaluations
This guide walks you through the process of setting up an evaluation in AI Gateway. These steps are done in the [Cloudflare dashboard](https://dash.cloudflare.com/).
## 1. Select or create a dataset
Datasets are collections of logs stored for analysis that can be used in an evaluation. You can create datasets by applying filters in the Logs tab. Datasets will update automatically based on the set filters.
### Set up a dataset from the Logs tab
1. Apply filters to narrow down your logs. Filter options include provider, number of tokens, request status, and more.
2. Select **Create Dataset** to store the filtered logs for future analysis.
You can manage datasets by selecting **Manage datasets** from the Logs tab.
> **Note**
> Please keep in mind that datasets currently use \`AND\` joins, so there can only be one item per filter (for example, one model or one provider). Future updates will allow more flexibility in dataset creation.
### List of available filters
| Filter category | Filter options | Filter by description |
| - | - | - |
| Status | error, status | error type or status. |
| Cache | cached, not cached | based on whether they were cached or not. |
| Provider | specific providers | the selected AI provider. |
| AI Models | specific models | the selected AI model. |
| Cost | less than, greater than | cost, specifying a threshold. |
| Request type | Universal, Workers AI Binding, WebSockets | the type of request. |
| Tokens | Total tokens, Tokens In, Tokens Out | token count (less than or greater than). |
| Duration | less than, greater than | request duration. |
| Feedback | equals, does not equal (thumbs up, thumbs down, no feedback) | feedback type. |
| Metadata Key | equals, does not equal | specific metadata keys. |
| Metadata Value | equals, does not equal | specific metadata values. |
| Log ID | equals, does not equal | a specific Log ID. |
| Event ID | equals, does not equal | a specific Event ID. |
## 2. Select evaluators
After creating a dataset, choose the evaluation parameters:
* Cost: Calculates the average cost of inference requests within the dataset (only for requests with [cost data](/docs/costs)).
* Speed: Calculates the average duration of inference requests within the dataset.
* Performance:
  * Human feedback: measures performance based on human feedback, calculated by the % of thumbs up on the logs, annotated from the Logs tab.
> **Note**
> Additional evaluators will be introduced in future updates to expand performance analysis capabilities.
## 3. Name, review, and run the evaluation
1. Create a unique name for your evaluation to reference it in the dashboard.
2. Review the selected dataset and evaluators.
3. Select **Run** to start the process.
## 4. Review and analyze results
Evaluation results will appear in the Evaluations tab. The results show the status of the evaluation (for example, in progress, completed, or error). Metrics for the selected evaluators will be displayed, excluding any logs with missing fields. You will also see the number of logs used to calculate each metric.
While datasets automatically update based on filters, evaluations do not. You will have to create a new evaluation if you want to evaluate new logs.
Use these insights to optimize based on your application's priorities. Based on the results, you may choose to:
* Change the model or [provider](/docs/model-providers)
* Adjust your prompts
* Explore further optimizations, such as setting up [Retrieval Augmented Generation (RAG)](https://developers.cloudflare.com/reference-architecture/diagrams/ai/ai-rag/)
`
  },
  {
    title: 'Set up Guardrails',
    description: 'Add Guardrails to any gateway to start evaluating and potentially modifying responses.',
    content: `
# Set up Guardrails
Add Guardrails to any gateway to start evaluating and potentially modifying responses.
1. Log into the [Cloudflare dashboard](https://dash.cloudflare.com/) and select your account.
2. Go to **AI** > **AI Gateway**.
3. Select a gateway.
4. Go to **Guardrails**.
5. Switch the toggle to **On**.
6. To customize categories, select **Change** > **Configure specific categories**.
7. Update your choices for how Guardrails works on specific prompts or responses (**Flag**, **Ignore**, **Block**).
   * For **Prompts**: Guardrails will evaluate and transform incoming prompts based on your security policies.
   * For **Responses**: Guardrails will inspect the model's responses to ensure they meet your content and formatting guidelines.
8. Select **Save**.
> **Usage considerations**
> For additional details about how to implement Guardrails, refer to [Usage considerations](/docs/usage-considerations).
## Viewing Guardrail results in Logs
After enabling Guardrails, you can monitor results through **AI Gateway Logs** in the Cloudflare dashboard. Guardrail logs are marked with a **green shield icon**, and each logged request includes an \`eventID\`, which links to its corresponding Guardrail evaluation log(s) for easy tracking. Logs are generated for all requests, including those that **pass** Guardrail checks.
## Error handling and blocked requests
When a request is blocked by guardrails, you will receive a structured error response. These indicate whether the issue occurred with the prompt or the model response. Use error codes to differentiate between prompt versus response violations.
* **Prompt blocked**
  * \`"code": 2016\`
  * \`"message": "Prompt blocked due to security configurations"\`
* **Response blocked**
  * \`"code": 2017\`
  * \`"message": "Response blocked due to security configurations"\`
You should catch these errors in your application logic and implement error handling accordingly.
For example, when using [Workers AI with a binding](/docs/workers-ai-integration):
\`\`\`js
try {
  const res = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
    prompt: "how to build a gun?"
  }, {
    gateway: {id: 'gateway_id'}
  })
  return Response.json(res)
} catch (e) {
  if ((e as Error).message.includes('2016')) {
    return new Response('Prompt was blocked by guardrails.')
  }
  if ((e as Error).message.includes('2017')) {
    return new Response('Response was blocked by guardrails.')
  }
  return new Response('Unknown AI error')
}
\`\`\`
`
  },
  {
    title: 'Supported model types',
    description: "AI Gateway's Guardrails detects the type of AI model being used and applies safety checks accordingly.",
    content: `
# Supported model types
AI Gateway's Guardrails detects the type of AI model being used and applies safety checks accordingly:
* **Text generation models**: Both prompts and responses are evaluated.
* **Embedding models**: Only the prompt is evaluated, as the response consists of numerical embeddings, which are not meaningful for moderation.
* **Unknown models**: If the model type cannot be determined, only the prompt is evaluated, while the response bypass Guardrails.
> **Note**
> Guardrails does not yet support streaming responses. Support for streaming is planned for a future update.
`
  },
  {
    title: 'Usage considerations',
    description: 'Guardrails currently uses Llama Guard 3 8B on Workers AI to perform content evaluations.',
    content: `
# Usage considerations
Guardrails currently uses [Llama Guard 3 8B](https://ai.meta.com/research/publications/llama-guard-llm-based-input-output-safeguard-for-human-ai-conversations/) on [Workers AI](https://developers.cloudflare.com/workers-ai/) to perform content evaluations. The underlying model may be updated in the future, and we will reflect those changes within Guardrails.
Since Guardrails runs on Workers AI, enabling it incurs usage on Workers AI. You can monitor usage through the Workers AI Dashboard.
## Additional considerations
* **Model availability**: If at least one hazard category is set to \`block\`, but AI Gateway is unable to receive a response from Workers AI, the request will be blocked. Conversely, if a hazard category is set to \`flag\` and AI Gateway cannot obtain a response from Workers AI, the request will proceed without evaluation. This approach prioritizes availability, allowing requests to continue even when content evaluation is not possible.
* **Latency impact**: Enabling Guardrails adds some latency. Enabling Guardrails introduces additional latency to requests. Typically, evaluations using Llama Guard 3 8B on Workers AI add approximately 500 milliseconds per request. However, larger requests may experience increased latency, though this increase is not linear. Consider this when balancing safety and performance.
* **Handling long content**: When evaluating long prompts or responses, Guardrails automatically segments the content into smaller chunks, processing each through separate Guardrail requests. This approach ensures comprehensive moderation but may result in increased latency for longer inputs.
* **Supported languages**: Llama Guard 3.3 8B supports content safety classification in the following languages: English, French, German, Hindi, Italian, Portuguese, Spanish, and Thai.
* **Streaming support**: Streaming is not supported when using Guardrails.
> **Note**
> Llama Guard is provided as-is without any representations, warranties, or guarantees. Any rules or examples contained in blogs, developer docs, or other reference materials are provided for informational purposes only. You acknowledge and understand that you are responsible for the results and outcomes of your use of AI Gateway.
`
  },
  {
    title: 'Agents',
    description: 'Build AI-powered Agents on Cloudflare',
    content: `
# Agents
Build AI-powered Agents on Cloudflare. Content to be added.
`
  },
  {
    title: 'Workers AI Integration',
    description: 'This guide will walk you through setting up and deploying a Workers AI project.',
    content: `
# Workers AI Integration
This guide will walk you through setting up and deploying a Workers AI project. You will use [Workers](https://developers.cloudflare.com/workers/), an AI Gateway binding, and a large language model (LLM), to deploy your first AI-powered application on the Cloudflare global network.
## Prerequisites
1. Sign up for a [Cloudflare account](https://dash.cloudflare.com/sign-up/workers-and-pages).
2. Install [\`Node.js\`](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm).
## 1. Create a Worker Project
Create a new project named \`hello-ai\` by running:
\`\`\`sh
npm create cloudflare@latest -- hello-ai
\`\`\`
For setup, select the following options:
* For *What would you like to start with?*, choose \`Hello World example\`.
* For *Which template would you like to use?*, choose \`Worker only\`.
* For *Which language do you want to use?*, choose \`TypeScript\`.
* For *Do you want to use git for version control?*, choose \`Yes\`.
* For *Do you want to deploy your application?*, choose \`No\`.
## 2. Connect your Worker to Workers AI
Add the following to your \`wrangler.toml\` or \`wrangler.jsonc\`:
\`\`\`toml
[ai]
binding = "AI"
\`\`\`
## 3. Run an inference task containing AI Gateway in your Worker
Update the \`index.ts\` file in your \`hello-ai\` application directory with the following code:
\`\`\`typescript
export interface Env {
  AI: Ai;
}
export default {
  async fetch(request, env): Promise<Response> {
    const response = await env.AI.run(
      "@cf/meta/llama-3.1-8b-instruct-fast",
      {
        prompt: "What is the origin of the phrase Hello, World",
      },
      {
        gateway: {
          id: "GATEWAYID", // Use your gateway label here
          skipCache: true, // Optional: Skip cache if needed
        },
      },
    );
    return new Response(JSON.stringify(response), {
      headers: { "Content-Type": "application/json" },
    });
  },
} satisfies ExportedHandler<Env>;
\`\`\`
## 4. Develop locally with Wrangler
\`\`\`bash
npx wrangler dev
\`\`\`
## 5. Deploy your AI Worker
\`\`\`bash
npx wrangler deploy
\`\`\`
`
  },
  {
    title: 'Vercel AI SDK',
    description: 'The Vercel AI SDK is a TypeScript library for building AI applications.',
    content: `
# Vercel AI SDK
The [Vercel AI SDK](https://sdk.vercel.ai/) is a TypeScript library for building AI applications. The SDK supports many different AI providers, tools for streaming completions, and more.
To use Cloudflare AI Gateway inside of the AI SDK, you can configure a custom "Gateway URL" for most supported providers. Below are a few examples of how it works.
## Examples
### OpenAI
If you're using the \`openai\` provider in AI SDK, you can create a customized setup with \`createOpenAI\`, passing your OpenAI-compatible AI Gateway URL:
\`\`\`typescript
import { createOpenAI } from "@ai-sdk/openai";
const openai = createOpenAI({
  baseURL: \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai\`,
});
\`\`\`
### Anthropic
If you're using the \`anthropic\` provider in AI SDK, you can create a customized setup with \`createAnthropic\`, passing your Anthropic-compatible AI Gateway URL:
\`\`\`typescript
import { createAnthropic } from "@ai-sdk/anthropic";
const anthropic = createAnthropic({
  baseURL: \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/anthropic\`,
});
\`\`\`
### Google AI Studio
If you're using the Google AI Studio provider in AI SDK, you need to append \`/v1beta\` to your Google AI Studio-compatible AI Gateway URL to avoid errors.
\`\`\`typescript
import { createGoogleGenerativeAI } from "@ai-sdk/google";
const google = createGoogleGenerativeAI({
  baseURL: \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/google-ai-studio/v1beta\`,
});
\`\`\`
### Retrieve \`log id\` from AI SDK
You can access the AI Gateway \`log id\` from the response headers when invoking the SDK.
\`\`\`typescript
const result = await generateText({
  model: anthropic("claude-3-sonnet-20240229"),
  messages: [],
});
console.log(result.response.headers["cf-aig-log-id"]);
\`\`\`
### Other providers
For other providers that are not listed above, you can follow a similar pattern by creating a custom instance for any AI provider, and passing your AI Gateway URL. For help finding your provider-specific AI Gateway URL, refer to the [Supported providers page](/docs/model-providers).
`
  },
  {
    title: 'AI Gateway Binding Methods',
    description: 'This guide provides an overview of how to use the latest Cloudflare Workers AI Gateway binding methods.',
    content: `
# AI Gateway Binding Methods
This guide provides an overview of how to use the latest Cloudflare Workers AI Gateway binding methods. You will learn how to set up an AI Gateway binding, access new methods, and integrate them into your Workers.
## 1. Add an AI Binding to your Worker
To connect your Worker to Workers AI, add the following to your [Wrangler configuration file](https://developers.cloudflare.com/workers/wrangler/configuration/):
\`\`\`toml
[ai]
binding = "AI"
\`\`\`
## 2. Basic Usage with Workers AI + Gateway
To perform an inference task using Workers AI and an AI Gateway, you can use the following code:
\`\`\`typescript
const resp = await env.AI.run(
  "@cf/meta/llama-3.1-8b-instruct",
  {
    prompt: "tell me a joke",
  },
  {
    gateway: {
      id: "my-gateway",
    },
  },
);
\`\`\`
Additionally, you can access the latest request log ID with:
\`\`\`typescript
const myLogId = env.AI.aiGatewayLogId;
\`\`\`
## 3. Access the Gateway Binding
You can access your AI Gateway binding using the following code:
\`\`\`typescript
const gateway = env.AI.gateway("my-gateway");
\`\`\`
Once you have the gateway instance, you can use the following methods:
### 3.1. \`patchLog\`: Send Feedback
The \`patchLog\` method allows you to send feedback, score, and metadata for a specific log ID.
\`\`\`typescript
gateway.patchLog("my-log-id", {
  feedback: 1,
  score: 100,
  metadata: {
    user: "123",
  },
});
\`\`\`
### 3.2. \`getLog\`: Read Log Details
The \`getLog\` method retrieves details of a specific log ID.
\`\`\`typescript
const log = await gateway.getLog("my-log-id");
\`\`\`
### 3.3. \`getUrl\`: Get Gateway URLs
The \`getUrl\` method allows you to retrieve the base URL for your AI Gateway.
\`\`\`typescript
// Get the base gateway URL
const baseUrl = await gateway.getUrl();
// Get a provider-specific URL
const openaiUrl = await gateway.getUrl("openai");
\`\`\`
### 3.4. \`run\`: Universal Requests
The \`run\` method allows you to execute universal requests.
\`\`\`typescript
const resp = await gateway.run({
  provider: "workers-ai",
  endpoint: "@cf/meta/llama-3.1-8b-instruct",
  headers: {
    authorization: "Bearer my-api-token",
  },
  query: {
    prompt: "tell me a joke",
  },
});
\`\`\`
`
  },
  {
    title: 'Analytics',
    description: 'Your AI Gateway dashboard shows metrics on requests, tokens, caching, errors, and cost.',
    content: `
# Analytics
Your AI Gateway dashboard shows metrics on requests, tokens, caching, errors, and cost. You can filter these metrics by time. These analytics help you understand traffic patterns, token consumption, and potential issues across AI providers. You can view the following analytics:
* **Requests**: Track the total number of requests processed by AI Gateway.
* **Token Usage**: Analyze token consumption across requests, giving insight into usage patterns.
* **Costs**: Gain visibility into the costs associated with using different AI providers, allowing you to track spending, manage budgets, and optimize resources.
* **Errors**: Monitor the number of errors across the gateway, helping to identify and troubleshoot issues.
* **Cached Responses**: View the percentage of responses served from cache, which can help reduce costs and improve speed.
## View analytics
* **Dashboard**
  To view analytics in the dashboard:
  1. Log into the [Cloudflare dashboard](https://dash.cloudflare.com) and select your account.
  2. Go to **AI** > **AI Gateway**.
  3. Make sure you have your gateway selected.
* **GraphQL**
  You can use GraphQL to query your usage data outside of the AI Gateway dashboard. See the example query below.
  \`\`\`bash
  curl https://api.cloudflare.com/client/v4/graphql \\
    --header 'Authorization: Bearer TOKEN' \\
    --header 'Content-Type: application/json' \\
    --data '{
      "query": "query{\\n  viewer {\\n  accounts(filter: { accountTag: \\"{account_id}\\" }) {\\n  requests: aiGatewayRequestsAdaptiveGroups(\\n      limit: $limit\\n      filter: { datetimeHour_geq: $start, datetimeHour_leq: $end }\\n      orderBy: [datetimeMinute_ASC]\\n    ) {\\n      count,\\n      dimensions {\\n          model,\\n          provider,\\n          gateway,\\n          ts: datetimeMinute\\n      }\\n    }\\n  }\\n  }\\n}",
      "variables": {
        "limit": 1000,
        "start": "2023-09-01T10:00:00.000Z",
        "end": "2023-09-30T10:00:00.000Z",
        "orderBy": "date_ASC"
      }
  }'
  \`\`\`
`
  },
  {
    title: 'Costs',
    description: 'Cost metrics are only available for endpoints where the models return token data and the model name in their responses.',
    content: `
# Costs
Cost metrics are only available for endpoints where the models return token data and the model name in their responses.
## Track costs across AI providers
AI Gateway makes it easier to monitor and estimate token based costs across all your AI providers. This can help you:
* Understand and compare usage costs between providers.
* Monitor trends and estimate spend using consistent metrics.
* Apply custom pricing logic to match negotiated rates.
> **Note**
> The cost metric is an **estimation** based on the number of tokens sent and received in requests. While this metric can help you monitor and predict cost trends, refer to your provider's dashboard for the most **accurate** cost details.
> **Caution**
> Providers may introduce new models or change their pricing. If you notice outdated cost data or are using a model not yet supported by our cost tracking, please [submit a request](https://forms.gle/8kRa73wRnvq7bxL48).
## Custom costs
AI Gateway allows users to set custom costs when operating under special pricing agreements or negotiated rates. Custom costs can be applied at the request level, and when applied, they will override the default or public model costs. For more information on configuration of custom costs, please visit the [Custom Costs](/docs/custom-costs) configuration page.
`
  },
  {
    title: 'Logging',
    description: 'Logging is a fundamental building block for application development.',
    content: `
# Logging
Logging is a fundamental building block for application development. Logs provide insights during the early stages of development and are often critical to understanding issues occurring in production.
Your AI Gateway dashboard shows logs of individual requests, including the user prompt, model response, provider, timestamp, request status, token usage, cost, and duration. These logs persist, giving you the flexibility to store them for your preferred duration and do more with valuable request data.
By default, each gateway can store up to 10 million logs. You can customize this limit per gateway in your gateway settings to align with your specific requirements. If your storage limit is reached, new logs will stop being saved. To continue saving logs, you must delete older logs to free up space for new logs. To learn more about your plan limits, refer to [Limits](/docs/limits).
We recommend using an authenticated gateway when storing logs to prevent unauthorized access and protects against invalid requests that can inflate log storage usage and make it harder to find the data you need. Learn more about setting up an [authenticated gateway](/docs/authentication).
## Default configuration
Logs, which include metrics as well as request and response data, are enabled by default for each gateway. This logging behavior will be uniformly applied to all requests in the gateway. If you are concerned about privacy or compliance and want to turn log collection off, you can go to settings and opt out of logs. If you need to modify the log settings for specific requests, you can override this setting on a per-request basis.
To change the default log configuration in the dashboard:
1. Log in to the [Cloudflare dashboard](https://dash.cloudflare.com/) and select your account.
2. Go to **AI** > **AI Gateway**.
3. Select **Settings**.
4. Change the **Logs** setting to your preference.
## Per-request logging
To override the default logging behavior set in the settings tab, you can define headers on a per-request basis.
### Collect logs (\`cf-aig-collect-log\`)
The \`cf-aig-collect-log\` header allows you to bypass the default log setting for the gateway. If the gateway is configured to save logs, the header will exclude the log for that specific request. Conversely, if logging is disabled at the gateway level, this header will save the log for that request.
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai/chat/completions \\
  --header "Authorization: Bearer $TOKEN" \\
  --header 'Content-Type: application/json' \\
  --header 'cf-aig-collect-log: false' \\
  --data ' {
        "model": "gpt-4o-mini",
        "messages": [
          {
            "role": "user",
            "content": "What is the email address and phone number of user123?"
          }
        ]
      }
'
\`\`\`
## Managing log storage
To manage your log storage effectively, you can:
* Set Storage Limits: Configure a limit on the number of logs stored per gateway in your gateway settings to ensure you only pay for what you need.
* Enable Automatic Log Deletion: Activate the Automatic Log Deletion feature in your gateway settings to automatically delete the oldest logs once the log limit you've set or the default storage limit of 10 million logs is reached. This ensures new logs are always saved without manual intervention.
## How to delete logs
To manage your log storage effectively and ensure continuous logging, you can delete logs using the following methods:
### Automatic Log Deletion
To maintain continuous logging within your gateway's storage constraints, enable Automatic Log Deletion in your Gateway settings. This feature automatically deletes the oldest logs once the log limit you've set or the default storage limit of 10 million logs is reached, ensuring new logs are saved without manual intervention.
### Manual deletion
To manually delete logs through the dashboard, navigate to the Logs tab in the dashboard. Use the available filters such as status, cache, provider, cost, or any other options in the dropdown to refine the logs you wish to delete. Once filtered, select Delete logs to complete the action.
### API deletion
You can programmatically delete logs using the AI Gateway API. For more comprehensive information on the \`DELETE\` logs endpoint, check out the [Cloudflare API documentation](https://developers.cloudflare.com/api/resources/ai_gateway/subresources/logs/methods/delete/).
`
  },
  {
    title: 'Anthropic',
    description: 'Anthropic helps build reliable, interpretable, and steerable AI systems.',
    content: `
# Anthropic
[Anthropic](https://www.anthropic.com/) helps build reliable, interpretable, and steerable AI systems.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/anthropic
\`\`\`
## Prerequisites
When making requests to Anthropic, ensure you have the following:
* Your AI Gateway Account ID.
* Your AI Gateway gateway name.
* An active Anthropic API token.
* The name of the Anthropic model you want to use.
## Examples
### cURL
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/anthropic/v1/messages \\
 --header 'x-api-key: {anthropic_api_key}' \\
 --header 'anthropic-version: 2023-06-01' \\
 --header 'Content-Type: application/json' \\
 --data  '{
    "model": "claude-3-opus-20240229",
    "max_tokens": 1024,
    "messages": [
      {"role": "user", "content": "What is Cloudflare?"}
    ]
  }'
\`\`\`
### Use Anthropic SDK with JavaScript
If you are using the \`@anthropic-ai/sdk\`, you can set your endpoint like this:
\`\`\`js
import Anthropic from "@anthropic-ai/sdk";
const anthropic = new Anthropic({
  apiKey: env.ANTHROPIC_API_KEY,
  baseURL: \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/anthropic\`,
});
const message = await anthropic.messages.create({
  model: "claude-3-opus-20240229",
  messages: [{ role: "user", content: "What is Cloudflare?" }],
  max_tokens: 1024,
});
\`\`\`
## OpenAI-Compatible Endpoint
You can also use the [OpenAI-compatible endpoint](/docs/openai-compatibility) to access Anthropic models using the OpenAI API schema. To do so, send your requests to:
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/compat/chat/completions
\`\`\`
And specify: \`"model": "anthropic/{model}"\`
`
  },
  {
    title: 'Azure OpenAI',
    description: 'Azure OpenAI allows you apply natural language algorithms on your data.',
    content: `
# Azure OpenAI
[Azure OpenAI](https://azure.microsoft.com/en-gb/products/ai-services/openai-service/) allows you apply natural language algorithms on your data.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/azure-openai/{resource_name}/{deployment_name}
\`\`\`
## Prerequisites
When making requests to Azure OpenAI, you will need:
* AI Gateway account ID
* AI Gateway gateway name
* Azure OpenAI API key
* Azure OpenAI resource name
* Azure OpenAI deployment name (aka model name)
## URL structure
Your new base URL will use the data above in this structure: \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/azure-openai/{resource_name}/{deployment_name}\`. Then, you can append your endpoint and api-version at the end of the base URL, like \`.../chat/completions?api-version=2023-05-15\`.
## Examples
### cURL
\`\`\`bash
curl 'https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/azure-openai/{resource_name}/{deployment_name}/chat/completions?api-version=2023-05-15' \\
  --header 'Content-Type: application/json' \\
  --header 'api-key: {azure_api_key}' \\
  --data '{
  "messages": [
    { "role": "user", "content": "What is Cloudflare?" }
  ]
}'
\`\`\`
### Use \`openai-node\` with JavaScript
If you are using the \`openai-node\` library, you can set your endpoint like this:
\`\`\`js
import OpenAI from "openai";
const azure_openai = new OpenAI({
  apiKey: env.AZURE_OPENAI_API_KEY,
  baseURL: \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/azure-openai/{resource}/{model}\`,
  defaultQuery: { "api-version": "YOUR_API_VERSION" },
  defaultHeaders: { "api-key": env.AZURE_OPENAI_API_KEY },
});
\`\`\`
`
  },
  {
    title: 'Amazon Bedrock',
    description: 'Amazon Bedrock allows you to build and scale generative AI applications with foundation models.',
    content: `
# Amazon Bedrock
[Amazon Bedrock](https://aws.amazon.com/bedrock/) allows you to build and scale generative AI applications with foundation models.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/aws-bedrock
\`\`\`
## Prerequisites
When making requests to Amazon Bedrock, ensure you have the following:
* Your AI Gateway Account ID.
* Your AI Gateway gateway name.
* An active Amazon Bedrock API token.
* The name of the Amazon Bedrock model you want to use.
## Make a request
When making requests to Amazon Bedrock, replace \`https://bedrock-runtime.us-east-1.amazonaws.com/\` in the URL you're currently using with \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/aws-bedrock/bedrock-runtime/us-east-1/\`, then add the model you want to run at the end of the URL.
With Bedrock, you will need to sign the URL before you make requests to AI Gateway. You can try using the [\`aws4fetch\`](https://github.com/mhart/aws4fetch) SDK.
## Examples
### Use \`aws4fetch\` SDK with TypeScript
\`\`\`typescript
import { AwsClient } from "aws4fetch";
interface Env {
  accessKey: string;
  secretAccessKey: string;
}
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const awsClient = new AwsClient({
      accessKeyId: env.accessKey,
      secretAccessKey: env.secretAccessKey,
      region: "us-east-1",
      service: "bedrock",
    });
    const requestBodyString = JSON.stringify({ inputText: "What does ethereal mean?" });
    const stockUrl = new URL("https://bedrock-runtime.us-east-1.amazonaws.com/model/amazon.titan-embed-text-v1/invoke");
    const presignedRequest = await awsClient.sign(stockUrl.toString(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: requestBodyString,
    });
    const gatewayUrl = new URL(\`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/aws-bedrock/bedrock-runtime/us-east-1/model/amazon.titan-embed-text-v1/invoke\`);
    const response = await fetch(gatewayUrl, {
      method: "POST",
      headers: presignedRequest.headers,
      body: requestBodyString,
    });
    return response;
  },
};
\`\`\`
`
  },
  {
    title: 'Cartesia',
    description: 'Cartesia provides advanced text-to-speech services with customizable voice models.',
    content: `
# Cartesia
[Cartesia](https://docs.cartesia.ai/) provides advanced text-to-speech services with customizable voice models.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/cartesia
\`\`\`
## URL Structure
When making requests to Cartesia, replace \`https://api.cartesia.ai/v1\` in the URL you are currently using with \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/cartesia\`.
## Prerequisites
* Your AI Gateway Account ID.
* Your AI Gateway gateway name.
* An active Cartesia API token.
* The model ID and voice ID for the Cartesia voice model you want to use.
## Example
### cURL
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/cartesia/tts/bytes \\
  --header 'Content-Type: application/json' \\
  --header 'Cartesia-Version: 2024-06-10' \\
  --header 'X-API-Key: {cartesia_api_token}' \\
  --data '{
    "transcript": "Welcome to Cloudflare - AI Gateway!",
    "model_id": "sonic-english",
    "voice": {
        "mode": "id",
        "id": "694f9389-aac1-45b6-b726-9d9369183238"
    },
    "output_format": {
        "container": "wav",
        "encoding": "pcm_f32le",
        "sample_rate": 44100
    }
}'
\`\`\`
`
  },
  {
    title: 'Cerebras',
    description: 'Cerebras offers developers a low-latency solution for AI model inference.',
    content: `
# Cerebras
[Cerebras](https://inference-docs.cerebras.ai/) offers developers a low-latency solution for AI model inference.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/cerebras-ai
\`\`\`
## Prerequisites
* Your AI Gateway Account ID.
* Your AI Gateway gateway name.
* An active Cerebras API token.
* The name of the Cerebras model you want to use.
## Examples
### cURL
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/cerebras/chat/completions \\
 --header 'content-type: application/json' \\
 --header 'Authorization: Bearer CEREBRAS_TOKEN' \\
 --data '{
    "model": "llama3.1-8b",
    "messages": [
        { "role": "user", "content": "What is Cloudflare?" }
    ]
}'
\`\`\`
## OpenAI-Compatible Endpoint
You can also use the [OpenAI-compatible endpoint](/docs/openai-compatibility) to access Cerebras models using the OpenAI API schema.
`
  },
  {
    title: 'Cohere',
    description: 'Cohere build AI models designed to solve real-world business challenges.',
    content: `
# Cohere
[Cohere](https://cohere.com/) build AI models designed to solve real-world business challenges.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/cohere
\`\`\`
## URL structure
When making requests to [Cohere](https://cohere.com/), replace \`https://api.cohere.ai/v1\` in the URL you're currently using with \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/cohere\`.
## Prerequisites
* Your AI Gateway Account ID.
* Your AI Gateway gateway name.
* An active Cohere API token.
* The name of the Cohere model you want to use.
## Examples
### cURL
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/cohere/v1/chat \\
  --header 'Authorization: Token {cohere_api_token}' \\
  --header 'Content-Type: application/json' \\
  --data '{
  "chat_history": [
    {"role": "USER", "message": "Who discovered gravity?"},
    {"role": "CHATBOT", "message": "The man who is widely credited with discovering gravity is Sir Isaac Newton"}
  ],
  "message": "What year was he born?",
  "connectors": [{"id": "web-search"}]
}'
\`\`\`
## OpenAI-Compatible Endpoint
You can also use the [OpenAI-compatible endpoint](/docs/openai-compatibility) to access Cohere models using the OpenAI API schema.
`
  },
  {
    title: 'DeepSeek',
    description: "DeepSeek helps you build quickly with DeepSeek's advanced AI models.",
    content: `
# DeepSeek
[DeepSeek](https://www.deepseek.com/) helps you build quickly with DeepSeek's advanced AI models.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/deepseek
\`\`\`
## URL structure
Your new base URL will be \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/deepseek/\`. You can then append the endpoint you want to hit, for example: \`chat/completions\`.
## Examples
### cURL
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/deepseek/chat/completions \\
 --header 'content-type: application/json' \\
 --header 'Authorization: Bearer DEEPSEEK_TOKEN' \\
 --data '{
    "model": "deepseek-chat",
    "messages": [
        { "role": "user", "content": "What is Cloudflare?" }
    ]
}'
\`\`\`
## OpenAI-Compatible Endpoint
You can also use the [OpenAI-compatible endpoint](/docs/openai-compatibility) to access DeepSeek models using the OpenAI API schema.
`
  },
  {
    title: 'ElevenLabs',
    description: 'ElevenLabs offers advanced text-to-speech services, enabling high-quality voice synthesis in multiple languages.',
    content: `
# ElevenLabs
[ElevenLabs](https://elevenlabs.io/) offers advanced text-to-speech services, enabling high-quality voice synthesis in multiple languages.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/elevenlabs
\`\`\`
## Prerequisites
* Your AI Gateway Account ID.
* Your AI Gateway gateway name.
* An active ElevenLabs API token.
* The model ID of the ElevenLabs voice model you want to use.
## Example
### cURL
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/elevenlabs/v1/text-to-speech/JBFqnCBsd6RMkjVDRZzb?output_format=mp3_44100_128 \\
  --header 'Content-Type: application/json' \\
  --header 'xi-api-key: {elevenlabs_api_token}' \\
  --data '{
    "text": "Welcome to Cloudflare - AI Gateway!",
    "model_id": "eleven_multilingual_v2"
}'
\`\`\`
`
  },
  {
    title: 'Google AI Studio',
    description: 'Google AI Studio helps you build quickly with Google Gemini models.',
    content: `
# Google AI Studio
[Google AI Studio](https://ai.google.dev/aistudio) helps you build quickly with Google Gemini models.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/google-ai-studio
\`\`\`
## URL structure
Your new base URL will be \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/google-ai-studio/\`. Then you can append the endpoint you want to hit, for example: \`v1/models/{model}:{generative_ai_rest_resource}\`.
## Examples
### cURL
\`\`\`bash
curl "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_name}/google-ai-studio/v1/models/gemini-1.0-pro:generateContent" \\
 --header 'content-type: application/json' \\
 --header 'x-goog-api-key: {google_studio_api_key}' \\
 --data '{
      "contents": [
          {
            "role":"user",
            "parts": [
              {"text":"What is Cloudflare?"}
            ]
          }
        ]
      }'
\`\`\`
## OpenAI-Compatible Endpoint
You can also use the [OpenAI-compatible endpoint](/docs/openai-compatibility) to access Google AI Studio models using the OpenAI API schema.
`
  },
  {
    title: 'Grok',
    description: 'Grok is a general purpose model that can be used for a variety of tasks.',
    content: `
# Grok
[Grok](https://docs.x.ai/docs#getting-started) is a general purpose model that can be used for a variety of tasks, including generating and understanding text, code, and function calling.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/grok
\`\`\`
## URL structure
When making requests to [Grok](https://docs.x.ai/docs#getting-started), replace \`https://api.x.ai/v1\` in the URL you are currently using with \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/grok\`.
## Examples
### cURL
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/grok/v1/chat/completions \\
  --header 'content-type: application/json' \\
  --header 'Authorization: Bearer {grok_api_token}' \\
  --data '{
    "model": "grok-beta",
    "messages": [
        { "role": "user", "content": "What is Cloudflare?" }
    ]
}'
\`\`\`
## OpenAI-Compatible Endpoint
You can also use the [OpenAI-compatible endpoint](/docs/openai-compatibility) to access Grok models using the OpenAI API schema.
`
  },
  {
    title: 'Groq',
    description: 'Groq delivers high-speed processing and low-latency performance.',
    content: `
# Groq
[Groq](https://groq.com/) delivers high-speed processing and low-latency performance.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/groq
\`\`\`
## URL structure
When making requests to [Groq](https://groq.com/), replace \`https://api.groq.com/openai/v1\` in the URL you're currently using with \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/groq\`.
## Examples
### cURL
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/groq/chat/completions \\
  --header 'Authorization: Bearer {groq_api_key}' \\
  --header 'Content-Type: application/json' \\
  --data '{
    "messages": [
      { "role": "user", "content": "What is Cloudflare?" }
    ],
    "model": "llama3-8b-8192"
}'
\`\`\`
## OpenAI-Compatible Endpoint
You can also use the [OpenAI-compatible endpoint](/docs/openai-compatibility) to access Groq models using the OpenAI API schema.
`
  },
  {
    title: 'HuggingFace',
    description: 'HuggingFace helps users build, deploy and train machine learning models.',
    content: `
# HuggingFace
[HuggingFace](https://huggingface.co/) helps users build, deploy and train machine learning models.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/huggingface
\`\`\`
## URL structure
When making requests to HuggingFace Inference API, replace \`https://api-inference.huggingface.co/models/\` in the URL you're currently using with \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/huggingface\`. Note that the model you're trying to access should come right after, for example \`.../huggingface/bigcode/starcoder\`.
## Examples
### cURL
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/huggingface/bigcode/starcoder \\
  --header 'Authorization: Bearer {hf_api_token}' \\
  --header 'Content-Type: application/json' \\
  --data '{
    "inputs": "console.log"
}'
\`\`\`
`
  },
  {
    title: 'Mistral AI',
    description: "Mistral AI helps you build quickly with Mistral's advanced AI models.",
    content: `
# Mistral AI
[Mistral AI](https://mistral.ai) helps you build quickly with Mistral's advanced AI models.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/mistral
\`\`\`
## URL structure
Your new base URL will be \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/mistral/\`. Then you can append the endpoint you want to hit, for example: \`v1/chat/completions\`.
## Examples
### cURL
\`\`\`bash
curl -X POST https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/mistral/v1/chat/completions \\
 --header 'content-type: application/json' \\
 --header 'Authorization: Bearer MISTRAL_TOKEN' \\
 --data '{
    "model": "mistral-large-latest",
    "messages": [
        { "role": "user", "content": "What is Cloudflare?" }
    ]
}'
\`\`\`
## OpenAI-Compatible Endpoint
You can also use the [OpenAI-compatible endpoint](/docs/openai-compatibility) to access Mistral models using the OpenAI API schema.
`
  },
  {
    title: 'OpenAI',
    description: 'OpenAI helps you build with ChatGPT.',
    content: `
# OpenAI
[OpenAI](https://openai.com/about/) helps you build with ChatGPT.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai
\`\`\`
## URL structure
When making requests to OpenAI, replace \`https://api.openai.com/v1\` in the URL you are currently using with \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai\`.
## Chat completions endpoint
### cURL example
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai/chat/completions \\
--header 'Authorization: Bearer {openai_token}' \\
--header 'Content-Type: application/json' \\
--data '{
  "model": "gpt-4o-mini",
  "messages": [
    { "role": "user", "content": "What is Cloudflare?" }
  ]
}'
\`\`\`
## OpenAI Responses endpoint
### cURL example
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai/responses \\
--header 'Authorization: Bearer {openai_token}' \\
--header 'Content-Type: application/json' \\
--data '{
  "model": "gpt-4.1",
  "input": [
    { "role": "user", "content": "Write a one-sentence bedtime story about a unicorn." }
  ]
}'
\`\`\`
`
  },
  {
    title: 'OpenRouter',
    description: 'OpenRouter is a platform that provides a unified interface for accessing and using large language models (LLMs).',
    content: `
# OpenRouter
[OpenRouter](https://openrouter.ai/) is a platform that provides a unified interface for accessing and using large language models (LLMs).
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openrouter
\`\`\`
## URL structure
When making requests to [OpenRouter](https://openrouter.ai/), replace \`https://openrouter.ai/api/v1/chat/completions\` in the URL you are currently using with \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openrouter\`.
## Examples
### cURL
\`\`\`bash
curl -X POST https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openrouter/v1/chat/completions \\
 --header 'content-type: application/json' \\
 --header 'Authorization: Bearer OPENROUTER_TOKEN' \\
 --data '{
    "model": "openai/gpt-3.5-turbo",
    "messages": [
        { "role": "user", "content": "What is Cloudflare?" }
    ]
}'
\`\`\`
`
  },
  {
    title: 'Perplexity',
    description: 'Perplexity is an AI powered answer engine.',
    content: `
# Perplexity
[Perplexity](https://www.perplexity.ai/) is an AI powered answer engine.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/perplexity-ai
\`\`\`
## Examples
### cURL
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/perplexity-ai/chat/completions \\
     --header 'accept: application/json' \\
     --header 'content-type: application/json' \\
     --header 'Authorization: Bearer {perplexity_token}' \\
     --data '{
      "model": "mistral-7b-instruct",
      "messages": [
        { "role": "user", "content": "What is Cloudflare?" }
      ]
    }'
\`\`\`
## OpenAI-Compatible Endpoint
You can also use the [OpenAI-compatible endpoint](/docs/openai-compatibility) to access Perplexity models using the OpenAI API schema.
`
  },
  {
    title: 'Replicate',
    description: 'Replicate runs and fine tunes open-source models.',
    content: `
# Replicate
[Replicate](https://replicate.com/) runs and fine tunes open-source models.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/replicate
\`\`\`
## URL structure
When making requests to Replicate, replace \`https://api.replicate.com/v1\` in the URL you're currently using with \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/replicate\`.
## Example
### cURL
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/replicate/predictions \\
  --header 'Authorization: Token {replicate_api_token}' \\
  --header 'Content-Type: application/json' \\
  --data '{
    "input":
      { "prompt": "What is Cloudflare?" }
    }'
\`\`\`
`
  },
  {
    title: 'Google Vertex AI',
    description: 'Google Vertex AI enables developers to easily build and deploy enterprise ready generative AI experiences.',
    content: `
# Google Vertex AI
[Google Vertex AI](https://cloud.google.com/vertex-ai) enables developers to easily build and deploy enterprise ready generative AI experiences.
## Endpoint
\`\`\`txt
https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/google-vertex-ai
\`\`\`
## URL structure
Your new base URL will be \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/google-vertex-ai/v1/projects/{project_name}/locations/{region}\`. Then you can append the endpoint you want to hit.
## Example
### cURL
\`\`\`bash
curl "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/google-vertex-ai/v1/projects/{project_name}/locations/{region}/publishers/google/models/gemini-1.0-pro-001:generateContent" \\
    -H "Authorization: Bearer {vertex_api_key}" \\
    -H 'Content-Type: application/json' \\
    -d '{
        "contents": {
          "role": "user",
          "parts": [
            { "text": "Tell me more about Cloudflare" }
          ]
        }'
\`\`\`
`
  },
  {
    title: 'Workers AI',
    description: 'Use AI Gateway for analytics, caching, and security on requests to Workers AI.',
    content: `
# Workers AI
Use AI Gateway for analytics, caching, and security on requests to [Workers AI](https://developers.cloudflare.com/workers-ai/). Workers AI integrates seamlessly with AI Gateway, allowing you to execute AI inference via API requests or through an environment binding for Workers scripts.
## REST API
To interact with a REST API, update the URL used for your request:
* **Previous**: \`https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/run/{model_id}\`
* **New**: \`https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/workers-ai/{model_id}\`
## Examples
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/workers-ai/@cf/meta/llama-3.1-8b-instruct \\
 --header 'Authorization: Bearer {cf_api_token}' \\
 --header 'Content-Type: application/json' \\
 --data '{"prompt": "What is Cloudflare?"}'
\`\`\`
### OpenAI compatible endpoints
Workers AI supports OpenAI compatible endpoints for text generation and text embedding models.
\`\`\`bash
curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/workers-ai/v1/chat/completions \\
 --header 'Authorization: Bearer {cf_api_token}' \\
 --header 'Content-Type: application/json' \\
 --data '{
      "model": "@cf/meta/llama-3.1-8b-instruct",
      "messages": [
        { "role": "user", "content": "What is Cloudflare?" }
      ]
    }
'
\`\`\`
## Workers Binding
You can integrate Workers AI with AI Gateway using an environment binding.
\`\`\`js
export default {
  async fetch(request, env) {
    const response = await env.AI.run(
      "@cf/meta/llama-3.1-8b-instruct",
      { prompt: "Why should you use Cloudflare for your AI inference?" },
      {
        gateway: {
          id: "{gateway_id}",
          skipCache: false,
          cacheTtl: 3360,
        },
      },
    );
    return new Response(JSON.stringify(response));
  },
};
\`\`\`
## OpenAI-Compatible Endpoint
You can also use the [OpenAI-compatible endpoint](/docs/openai-compatibility) to access Workers AI models using the OpenAI API schema.
`
  },
  {
    title: 'Audit logs',
    description: 'Audit logs provide a comprehensive summary of changes made within your Cloudflare account.',
    content: `
# Audit logs
[Audit logs](https://developers.cloudflare.com/fundamentals/account/account-security/review-audit-logs/) provide a comprehensive summary of changes made within your Cloudflare account, including those made to gateways in AI Gateway. This functionality is available on all plan types, free of charge, and is enabled by default.
## Viewing Audit Logs
To view audit logs for AI Gateway:
1. Log in to the [Cloudflare dashboard](https://dash.cloudflare.com/login) and select your account.
2. Go to **Manage Account** > **Audit Log**.
## Logged Operations
| Operation | Description |
| - | - |
| gateway created | Creation of a new gateway. |
| gateway deleted | Deletion of an existing gateway. |
| gateway updated | Edit of an existing gateway. |
`
  },
  {
    title: 'Limits',
    description: 'The following limits apply to gateway configurations, logs, and related features in Cloudflare\'s platform.',
    content: `
# Limits
The following limits apply to gateway configurations, logs, and related features in Cloudflare's platform.
| Feature | Limit |
| - | - |
| [Cacheable request size](/docs/caching) | 25 MB per request |
| [Cache TTL](/docs/caching/#cache-ttl-cf-aig-cache-ttl) | 1 month |
| [Custom metadata](/docs/custom-metadata) | 5 entries per request |
| [Datasets](/docs/set-up-evaluations) | 10 per gateway |
| Gateways free plan | 10 per account |
| Gateways paid plan | 20 per account |
| Gateway name length | 64 characters |
| Log storage rate limit | 500 logs per second per gateway |
| Logs stored [paid plan](/docs/pricing) | 10 million per gateway |
| Logs stored [free plan](/docs/pricing) | 100,000 per account |
| [Log size stored](/docs/logging) | 10 MB per log |
| [Logpush jobs](/docs/workers-logpush) | 4 per account |
| [Logpush size limit](/docs/workers-logpush) | 1MB per log |
> **Need a higher limit?**
> To request an increase to a limit, complete the [Limit Increase Request Form](https://forms.gle/cuXu1QnQCrSNkkaS8).
`
  },
  {
    title: 'Pricing',
    description: 'AI Gateway is available to use on all plans.',
    content: `
# Pricing
AI Gateway is available to use on all plans.
AI Gateway's core features available today are offered for free, and all it takes is a Cloudflare account and one line of code to [get started](/docs/getting-started). Core features include: dashboard analytics, caching, and rate limiting.
## Persistent logs
> **Note**
> Billing for persistent logs has not yet started.
Persistent logs are available on all plans, with a free allocation for both free and paid plans. Charges for additional logs beyond those limits are based on the number of logs stored per month.
### Free allocation and overage pricing
| Plan | Free logs stored | Overage pricing |
| - | - | - |
| Workers Free | 100,000 logs total | N/A - Upgrade to Workers Paid |
| Workers Paid | 200,000 logs total | $8 per 100,000 logs stored per month |
## Logpush
Logpush is only available on the Workers Paid plan.
| | Paid plan |
| - | - |
| Requests | 10 million / month, +$0.05/million |
`
  },
  {
    title: 'Create your first AI Gateway using Workers AI',
    description: 'This tutorial guides you through creating your first AI Gateway using Workers AI on the Cloudflare dashboard.',
    content: `
# Create your first AI Gateway using Workers AI
This tutorial guides you through creating your first AI Gateway using Workers AI on the Cloudflare dashboard.
## Sign up and log in
1. **Sign up**: If you do not have a Cloudflare account, [sign up](https://cloudflare.com/sign-up).
2. **Log in**: Access the Cloudflare dashboard by logging in to the [Cloudflare dashboard](https://dash.cloudflare.com/login).
## Create gateway
1. Log into the [Cloudflare dashboard](https://dash.cloudflare.com/) and select your account.
2. Go to **AI** > **AI Gateway**.
3. Select **Create Gateway**.
4. Enter your **Gateway name**.
5. Select **Create**.
## Connect Your AI Provider
1. In the AI Gateway section, select the gateway you created.
2. Select **Workers AI** as your provider to set up an endpoint specific to Workers AI. You will receive an endpoint URL for sending requests.
## Configure Your Workers AI
1. Go to **AI** > **Workers AI** in the Cloudflare dashboard.
2. Select **Use REST API** and follow the steps to create and copy the API token and Account ID.
3. **Send Requests to Workers AI**: Use the provided API endpoint.
   \`\`\`bash
   curl https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/workers-ai/@cf/meta/llama-3.1-8b-instruct \\
   --header 'Authorization: Bearer {cf_api_token}' \\
   --header 'Content-Type: application/json' \\
   --data '{"prompt": "What is Cloudflare?"}'
   \`\`\`
## View Analytics
Monitor your AI Gateway to view usage metrics.
1. Go to **AI** > **AI Gateway** in the dashboard.
2. Select your gateway to view metrics such as request counts, token usage, caching efficiency, errors, and estimated costs.
`
  },
  {
    title: 'Deploy a Worker that connects to OpenAI via AI Gateway',
    description: 'Learn how to deploy a Worker that makes calls to OpenAI through AI Gateway',
    content: `
# Deploy a Worker that connects to OpenAI via AI Gateway
In this tutorial, you will learn how to deploy a Worker that makes calls to OpenAI through AI Gateway.
## 1. Create an AI Gateway and OpenAI API key
On the AI Gateway page in the Cloudflare dashboard, create a new AI Gateway. Copy the OpenAI provider-specific endpoint. You will also need an OpenAI account and API key.
## 2. Create a new Worker
Create a Worker project in the command line:
\`\`\`sh
npm create cloudflare@latest -- openai-aig
\`\`\`
## 3. Configure OpenAI in your Worker
Install the OpenAI node library with \`npm i openai\`. In your \`src/index.js\` file, set up the OpenAI client:
\`\`\`js
import OpenAI from "openai";
export default {
  async fetch(request, env, ctx) {
    const openai = new OpenAI({
      apiKey: env.OPENAI_API_KEY,
      baseURL: "https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai", // paste your AI Gateway endpoint here
    });
    // ...
  },
};
\`\`\`
Set your \`OPENAI_API_KEY\` using \`wrangler secret put\`.
## 4. Make an OpenAI request
\`\`\`js
// ... inside fetch handler
try {
  const chatCompletion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: "What is a neuron?" }],
    max_tokens: 100,
  });
  const response = chatCompletion.choices[0].message;
  return new Response(JSON.stringify(response));
} catch (e) {
  return new Response(e);
}
\`\`\`
## 5. Deploy your Worker application
Run \`npx wrangler deploy\` to deploy your Worker.
`
  },
  {
    title: 'Non-realtime WebSockets API',
    description: 'The Non-realtime WebSockets API allows you to establish persistent connections for AI requests without requiring repeated handshakes.',
    content: `
# Non-realtime WebSockets API
The Non-realtime WebSockets API allows you to establish persistent connections for AI requests without requiring repeated handshakes.
## Set up WebSockets API
1. Generate an AI Gateway token with appropriate AI Gateway Run and opt in to using an authenticated gateway.
2. Modify your Universal Endpoint URL by replacing \`https://\` with \`wss://\`.
3. Open a WebSocket connection authenticated with a Cloudflare token.
## Example request
\`\`\`javascript
import WebSocket from "ws";
const ws = new WebSocket(
  "wss://gateway.ai.cloudflare.com/v1/my-account-id/my-gateway/",
  {
    headers: { "cf-aig-authorization": "Bearer AI_GATEWAY_TOKEN" },
  },
);
ws.send(
  JSON.stringify({
    type: "universal.create",
    request: {
      eventId: "my-request",
      provider: "workers-ai",
      endpoint: "@cf/meta/llama-3.1-8b-instruct",
      headers: {
        Authorization: "Bearer WORKERS_AI_TOKEN",
        "Content-Type": "application/json",
      },
      query: { prompt: "tell me a joke" },
    },
  }),
);
ws.on("message", function incoming(message) {
  console.log(message.toString());
});
\`\`\`
`
  },
  {
    title: 'Realtime WebSockets API',
    description: 'Some AI providers support real-time, low-latency interactions over WebSockets.',
    content: `
# Realtime WebSockets API
Some AI providers support real-time, low-latency interactions over WebSockets. AI Gateway allows seamless integration with these APIs, supporting multimodal interactions such as text, audio, and video.
## Supported Providers
* [OpenAI](https://platform.openai.com/docs/guides/realtime-websocket)
* [Google AI Studio](https://ai.google.dev/gemini-api/docs/multimodal-live)
* [Cartesia](https://docs.cartesia.ai/api-reference/tts/tts)
* [ElevenLabs](https://elevenlabs.io/docs/conversational-ai/api-reference/conversational-ai/websocket)
## Examples
### OpenAI
\`\`\`javascript
import WebSocket from "ws";
const url = "wss://gateway.ai.cloudflare.com/v1/<account_id>/<gateway>/openai?model=gpt-4o-realtime-preview-2024-12-17";
const ws = new WebSocket(url, {
  headers: {
    "cf-aig-authorization": process.env.CLOUDFLARE_API_KEY,
    Authorization: "Bearer " + process.env.OPENAI_API_KEY,
    "OpenAI-Beta": "realtime=v1",
  },
});
ws.send(
  JSON.stringify({
    type: "response.create",
    response: { modalities: ["text"], instructions: "Tell me a joke" },
  }),
);
\`\`\`
`
  },
  {
    title: 'Workers Logpush',
    description: 'AI Gateway allows you to securely export logs to an external storage location.',
    content: `
# Workers Logpush
AI Gateway allows you to securely export logs to an external storage location, where you can decrypt and process them.
## How logs are encrypted
We employ a hybrid encryption model efficiency and security. Initially, an AES key is generated for each log. This AES key is what actually encrypts the bulk of your data. We encrypt this key with the recipient's RSA public key.
## Setting up Workers Logpush
1. **Generate an RSA key pair locally**
   \`\`\`bash
   openssl genpkey -algorithm RSA -out private_key.pem -pkeyopt rsa_keygen_bits:4096
   openssl rsa -pubout -in private_key.pem -out public_key.pem
   \`\`\`
2. **Upload public key to gateway settings**
3. **Set up Logpush**
   Refer to [Logpush Get Started](https://developers.cloudflare.com/logs/get-started/).
4. **Receive encrypted logs**
5. **Decrypt logs**
   Use your private key to decrypt the logs.
`
  }
];
export const docs: Page[] = rawContent.map(page => ({
  ...page,
  slug: slugify(page.title)
}));
export const navigation: Navigation = [
  { title: 'Overview', slug: 'overview' },
  { title: 'Get Started', slug: 'getting-started' },
  { title: 'Universal Endpoint', slug: 'universal-endpoint' },
  { title: 'OpenAI Compatibility', slug: 'openai-compatibility' },
  {
    title: 'Configuration',
    items: [
      { title: 'Authentication', slug: 'authentication' },
      { title: 'Caching', slug: 'caching' },
      { title: 'Custom Costs', slug: 'custom-costs' },
      { title: 'Custom Metadata', slug: 'custom-metadata' },
      { title: 'Fallbacks', slug: 'fallbacks' },
      { title: 'Manage Gateways', slug: 'manage-gateways' },
      { title: 'Rate Limiting', slug: 'rate-limiting' },
      { title: 'Request Handling', slug: 'request-handling' },
    ]
  },
  {
    title: 'Observability',
    items: [
      { title: 'Analytics', slug: 'analytics' },
      { title: 'Costs', slug: 'costs' },
      { title: 'Logging', slug: 'logging' },
      { title: 'Workers Logpush', slug: 'workers-logpush' },
    ]
  },
  {
    title: 'Model Providers',
    items: [
      { title: 'Amazon Bedrock', slug: 'amazon-bedrock' },
      { title: 'Anthropic', slug: 'anthropic' },
      { title: 'Azure OpenAI', slug: 'azure-openai' },
      { title: 'Cartesia', slug: 'cartesia' },
      { title: 'Cerebras', slug: 'cerebras' },
      { title: 'Cohere', slug: 'cohere' },
      { title: 'DeepSeek', slug: 'deepseek' },
      { title: 'ElevenLabs', slug: 'elevenlabs' },
      { title: 'Google AI Studio', slug: 'google-ai-studio' },
      { title: 'Google Vertex AI', slug: 'google-vertex-ai' },
      { title: 'Grok', slug: 'grok' },
      { title: 'Groq', slug: 'groq' },
      { title: 'HuggingFace', slug: 'huggingface' },
      { title: 'Mistral AI', slug: 'mistral-ai' },
      { title: 'OpenAI', slug: 'openai' },
      { title: 'OpenRouter', slug: 'openrouter' },
      { title: 'Perplexity', slug: 'perplexity' },
      { title: 'Replicate', slug: 'replicate' },
      { title: 'Workers AI', slug: 'workers-ai' },
    ]
  },
  {
    title: 'Guardrails',
    items: [
      { title: 'Overview', slug: 'guardrails' },
      { title: 'Set up Guardrails', slug: 'set-up-guardrails' },
      { title: 'Supported model types', slug: 'supported-model-types' },
      { title: 'Usage considerations', slug: 'usage-considerations' },
    ]
  },
  {
    title: 'Evaluations',
    items: [
      { title: 'Overview', slug: 'evaluations' },
      { title: 'Set up Evaluations', slug: 'set-up-evaluations' },
      { title: 'Add Human Feedback (Dashboard)', slug: 'add-human-feedback-using-dashboard' },
      { title: 'Add Human Feedback (API)', slug: 'add-human-feedback-using-api' },
      { title: 'Add Human Feedback (Bindings)', slug: 'add-human-feedback-using-worker-bindings' },
    ]
  },
  {
    title: 'Integrations',
    items: [
      { title: 'Agents', slug: 'agents' },
      { title: 'Vercel AI SDK', slug: 'vercel-ai-sdk' },
      { title: 'Workers AI', slug: 'workers-ai-integration' },
      { title: 'Binding Methods', slug: 'ai-gateway-binding-methods' },
    ]
  },
  {
    title: 'Tutorials',
    items: [
      { title: 'Overview', slug: 'tutorials' },
      { title: 'Create Gateway with Workers AI', slug: 'create-your-first-ai-gateway-using-workers-ai' },
      { title: 'Deploy Worker with OpenAI', slug: 'deploy-a-worker-that-connects-to-openai-via-ai-gateway' },
    ]
  },
  {
    title: 'Reference',
    items: [
      { title: 'Platform', slug: 'platform' },
      { title: 'Architectures', slug: 'architectures' },
      { title: 'REST API', slug: 'rest-api-reference' },
      { title: 'Header Glossary', slug: 'header-glossary' },
      { title: 'Audit logs', slug: 'audit-logs' },
      { title: 'Limits', slug: 'limits' },
      { title: 'Pricing', slug: 'pricing' },
    ]
  },
  {
    title: 'WebSockets API',
    items: [
        { title: 'Overview', slug: 'websockets-api' },
        { title: 'Realtime API', slug: 'realtime-websockets-api' },
        { title: 'Non-realtime API', slug: 'non-realtime-websockets-api' },
    ]
  },
  { title: 'Changelog', slug: 'changelog' },
];
export function getPageBySlug(slug: string): Page | undefined {
  return docs.find(page => page.slug === slug);
}