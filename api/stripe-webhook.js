import { sandboxHandlers } from '../lib/stripe-sandbox.js'
const handlers = sandboxHandlers()
export const POST = handlers.webhook
