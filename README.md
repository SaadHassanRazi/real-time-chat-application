# XeroxChat - Production-Grade Real-Time Chat Application



A production-ready real-time chat application built with **Node.js, Express.js, Socket.IO, and TypeScript**. Designed for **long-term maintainability, scalability, and enterprise-grade quality**.



## Key Features



### Core Functionality
- Real-time messaging using Socket.IO with fully typed events
- Multiple chat rooms with active user tracking
- User management with duplicate username prevention
- Responsive UI with modern styling
- Server-side message formatting with timezone support (Asia/Dhaka)



### Production Quality
- **Zero `any` usage** - 100% type-safe TypeScript with strict mode
- **Input validation** - Zod schemas with XSS sanitization
- **Error handling** - Custom typed error classes and recovery
- **Structured logging** - Production-ready logger with levels
- **Full test coverage** - Vitest with 39+ passing tests
- **Environment validation** - Typed config management
- **Graceful shutdown** - Proper process cleanup and signal handling
- **Scalability ready** - Redis adapter types included



## Project Structure



```
Real-Time-Chat-Application/
├── src/                                    # Server source (TypeScript)
│   ├── main.ts                             # NEW: Main entry point with graceful shutdown
│   ├── server.ts                           # Legacy entry point (still supported)
│   ├── config/
│   │   └── index.ts                        # NEW: Env validation & config management
│   ├── app/
│   │   └── express.ts                      # NEW: Express app factory with middleware
│   ├── socket/
│   │   ├── index.ts
│   │   ├── handlers.ts                     # NEW: Decoupled event handlers
│   │   └── server.ts                       # NEW: Typed Socket.IO factory
│   ├── services/
│   │   ├── index.ts
│   │   ├── user.service.ts                 # NEW: Class-based with DI support
│   │   ├── message.service.ts              # NEW: Message formatting service
│   │   └── logger.service.ts               # NEW: Structured logging
│   ├── types/
│   │   ├── index.ts                        # Core types (readonly/immutable)
│   │   ├── socket.types.ts                 # NEW: Strongly-typed socket events
│   │   └── errors.ts                       # NEW: Custom error classes
│   ├── validation/
│   │   ├── index.ts
│   │   └── schemas.ts                      # NEW: Zod validation schemas
│   └── utils/
│       ├── messages.ts                     # Legacy (deprecated - use message.service)
│       └── users.ts                        # Legacy (deprecated - use user.service)
├── public/                                 # Client-side code
│   ├── index.html
│   ├── chat.html
│   ├── js/
│   │   ├── script.ts
│   │   ├── script.js
│   │   └── socket.io.d.ts
│   └── css/
│       └── style.css
├── tests/                                  # NEW: Test suite
│   ├── services/
│   │   ├── user.service.test.ts
│   │   └── message.service.test.ts
│   ├── socket/
│   │   └── handlers.test.ts
│   └── validation/
│       └── schemas.test.ts
├── dist/                                   # Compiled output (generated)
├── tsconfig.json                           # UPDATED: Extra strict rules
├── vitest.config.ts                        # NEW: Vitest configuration
├── nodemon.json                            # UPDATED: For main.ts
├── webpack.config.js
├── .env.example                            # NEW: Environment template
├── package.json                            # UPDATED: New scripts & deps
└── README.md                               # This file
```



** = New or significantly improved in v2.0**



## Getting Started



### Prerequisites
- Node.js >= 18.0.0
- npm or yarn



### Installation



```bash
# Clone repository
git clone <repository-url>
cd Real-Time-Chat-Application



# Install dependencies
npm install
```



### Setup Environment
```bash
# Copy environment template
cp .env.example .env



# Edit .env with your settings (optional - defaults are provided)
# NODE_ENV=development
# PORT=3000
# CORS_ORIGIN=*
# DEFAULT_TIMEZONE=Asia/Dhaka
```



## Running the Application



### Development



```bash
# Start with hot-reload (recommended)
npm run dev:watch



# Or start with ts-node (no watch)
npm run dev



# Or start legacy version
npm run dev:legacy
```



The application will be available at `http://localhost:3000`



### Production Build



```bash
# Build TypeScript and client code
npm run build



# Start production server
npm start
```



## Testing



```bash
# Run all tests
npm test