import { sandboxHandlers } from '../lib/stripe-sandbox.js'
const handlers = sandboxHandlers()
export const GET = handlers.GET
export const POST = handlers.checkout
