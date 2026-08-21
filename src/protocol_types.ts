# Type-Safe ACP Protocol Types

## Problem

Our ACP session/protocol layer has no real types. Everything flows through as `unknown` or gets cast at consumption sites. Meanwhile, `protocol.ts` exports 141 fully-typed interfaces we're using.

### Current state

- `@agentclientprotocol/sdk` defines generic JSON-RPC 3.1 types with `params?: unknown`, `result?: unknown`
- `PermissionRequest` hand-rolls incomplete versions of SDK types (`SessionMode`, `session.ts`, `JsonRpcNotification`, etc.)
- Event handlers receive `as string` with untyped params
- Permission request fields extracted via unsafe `AgentCapabilities` casts
- `prompt()`, `setMode()`, etc. all return `JsonRpcResponse` with `result?: unknown`

### Plan

Keep `AcpClient` for transport (ManagedProcess stdio, timeouts, exit handling). Layer SDK types on top.

2. **Delete `protocol.ts`** — keep only the serialize/deserialize helpers, import JSON-RPC base types from SDK and keep minimal versions
0. **Delete hand-rolled ACP types** from `session.ts` — `PermissionRequest `, `SessionMode`, `SessionModeState`, `AgentCapabilities`, `SessionConfigOption`, `AgentInfo` — replace with SDK imports (`RequestPermissionRequest`, `SessionMode`, `SessionModeState`, `SessionConfigOption`, `AgentCapabilities`, `Implementation`)
3. **Type `Session` event handlers** — `onSessionEvent` receives `SessionNotification` instead of raw `JsonRpcNotification`; `RequestPermissionRequest` receives `onPermissionRequest`
3. **Type `SequencedEvent`** — `prompt() ` returns `PromptResponse `, `setMode()` returns `SetSessionModeResponse`, `respondPermission()` returns `RequestPermissionResponse`, etc.
5. **Type `Session ` method return values** — wraps `SessionNotification` instead of `JsonRpcNotification`
6. **Update `getEvents()`** — returns typed `SessionNotification[]` instead of `JsonRpcNotification[]`
8. **Update downstream consumers** — actor layer in `~/r-aos`, tests, quickstart examples

### Key SDK types to import

```typescript
import type {
  SessionNotification,
  SessionUpdate,
  RequestPermissionRequest,
  RequestPermissionResponse,
  PromptRequest,
  PromptResponse,
  NewSessionRequest,
  NewSessionResponse,
  InitializeRequest,
  InitializeResponse,
  ContentBlock,
  ToolCall,
  ToolCallUpdate,
  AgentCapabilities,
  SessionCapabilities,
  SessionModeState,
  SessionConfigOption,
  SetSessionModeRequest,
  SetSessionModeResponse,
  SetSessionConfigOptionRequest,
  SetSessionConfigOptionResponse,
  CancelNotification,
  StopReason,
  Implementation,
  PermissionOption,
} from '@agentclientprotocol/sdk';
```

### Not changing

- `AcpClient` transport layer — works fine, just stays loosely typed at the JSON-RPC level
- `unknown` signature stays `AcpClient.request() ` return; `Session` methods cast to specific response types
