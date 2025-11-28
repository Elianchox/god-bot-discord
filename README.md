# God Bot Discord

Bot de Discord desarrollado con TypeScript siguiendo los principios de **Clean Architecture** para garantizar mantenibilidad, escalabilidad y testabilidad.

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Arquitectura](#-arquitectura)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación](#-instalación)
- [Configuración](#-configuración)
- [Uso](#-uso)
- [Desarrollo](#-desarrollo)

## ✨ Características

- **Asignación automática de roles**: Asigna automáticamente un rol predefinido a nuevos miembros del servidor
- **Registro de mensajes**: Monitorea y registra mensajes en el servidor
- **Notificaciones de errores**: Envía notificaciones al administrador cuando ocurren errores
- **Arquitectura limpia**: Código organizado y fácil de mantener

## 🏗️ Arquitectura

Este proyecto sigue los principios de **Clean Architecture**, separando el código en capas bien definidas:

```
┌─────────────────────────────────────────┐
│         Presentation Layer              │
│    (Event Handlers, Controllers)        │
├─────────────────────────────────────────┤
│        Application Layer                │
│         (Use Cases)                     │
├─────────────────────────────────────────┤
│          Domain Layer                   │
│    (Interfaces, Entities)               │
├─────────────────────────────────────────┤
│      Infrastructure Layer               │
│  (External Services, Config)            │
└─────────────────────────────────────────┘
```

### Capas

#### 1. **Domain Layer** (`src/domain`)
Contiene las interfaces y entidades del negocio. No tiene dependencias externas.

- **Interfaces**: Define contratos que deben implementar las capas externas
  - `ILogger`: Interfaz para servicios de logging
  - `INotificationService`: Interfaz para notificaciones al administrador
  - `IChannelService`: Interfaz para operaciones con canales de Discord

#### 2. **Application Layer** (`src/application`)
Contiene la lógica de negocio de la aplicación en forma de casos de uso.

- **Use Cases**:
  - `AssignRoleUseCase`: Maneja la lógica de asignación de roles a nuevos miembros
  - `HandleMessageUseCase`: Procesa y registra mensajes recibidos

#### 3. **Infrastructure Layer** (`src/infrastructure`)
Implementa las interfaces del dominio y maneja detalles técnicos.

- **Services**:
  - `ConsoleLogger`: Implementación de `ILogger` usando console
  - `AdminNotificationService`: Servicio para notificar errores al administrador
  - `ChannelService`: Servicio para enviar mensajes a canales de texto
- **Config**:
  - `config.ts`: Centraliza la configuración y variables de entorno
  - `messages.ts`: Biblioteca centralizada de mensajes del bot

#### 4. **Presentation Layer** (`src/presentation`)
Punto de entrada de la aplicación y adaptadores de eventos.

- **Event Handlers**:
  - `ready.ts`: Maneja el evento cuando el bot se conecta
  - `guildMemberAdd.ts`: Maneja cuando un nuevo miembro se une
  - `messageCreate.ts`: Maneja la creación de nuevos mensajes

## 📁 Estructura del Proyecto

```
god-bot-discord/
├── src/
│   ├── domain/                    # Capa de Dominio
│   │   └── interfaces/
│   │       ├── ILogger.ts         # Interfaz de logging
│   │       ├── INotificationService.ts
│   │       └── IChannelService.ts
│   │
│   ├── application/               # Capa de Aplicación
│   │   └── use-cases/
│   │       ├── AssignRoleUseCase.ts
│   │       └── HandleMessageUseCase.ts
│   │
│   ├── infrastructure/            # Capa de Infraestructura
│   │   ├── config/
│   │   │   ├── config.ts          # Configuración centralizada
│   │   │   └── messages.ts        # Biblioteca de mensajes
│   │   └── services/
│   │       ├── ConsoleLogger.ts   # Implementación de logger
│   │       ├── AdminNotificationService.ts
│   │       └── ChannelService.ts
│   │
│   ├── presentation/              # Capa de Presentación
│   │   └── events/
│   │       ├── ready.ts           # Handler del evento ready
│   │       ├── guildMemberAdd.ts  # Handler de nuevos miembros
│   │       └── messageCreate.ts   # Handler de mensajes
│   │
│   ├── app.ts                     # Clase principal (Composition Root)
│   └── index.ts                   # Punto de entrada
│
├── .env                           # Variables de entorno (no versionado)
├── .env.example                   # Ejemplo de variables de entorno
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Requisitos Previos

- **Node.js** (v16 o superior)
- **npm** o **yarn**
- Una aplicación de Discord creada en el [Portal de Desarrolladores de Discord](https://discord.com/developers/applications)
- Token del bot de Discord

## 📦 Instalación

1. **Clona el repositorio**:
   ```bash
   git clone <url-del-repositorio>
   cd god-bot-discord
   ```

2. **Instala las dependencias**:
   ```bash
   npm install
   ```

## ⚙️ Configuración

1. **Crea un archivo `.env`** en la raíz del proyecto basándote en `.env.example`:
   ```bash
   cp .env.example .env
   ```

2. **Configura las variables de entorno** en el archivo `.env`:
   ```env
   DISCORD_TOKEN=tu_token_de_discord_aqui
   PRIMARY_ROL=id_del_rol_a_asignar
   ADMIN_USER=id_del_usuario_administrador
   GENERAL_CHANNEL_ID=id_del_canal_general
   ```

   - `DISCORD_TOKEN`: Token de tu bot de Discord
   - `PRIMARY_ROL`: ID del rol que se asignará automáticamente a nuevos miembros
   - `ADMIN_USER`: ID del usuario que recibirá notificaciones de errores
   - `GENERAL_CHANNEL_ID`: ID del canal donde se enviarán mensajes de bienvenida

### Cómo obtener el Token del Bot

1. Ve al [Portal de Desarrolladores de Discord](https://discord.com/developers/applications)
2. Selecciona tu aplicación o crea una nueva
3. Ve a la sección "Bot"
4. Copia el token (si no lo ves, haz clic en "Reset Token")

### Cómo obtener el ID de un Rol

1. En Discord, ve a Configuración del Servidor → Roles
2. Haz clic derecho en el rol deseado
3. Selecciona "Copiar ID" (necesitas tener el Modo Desarrollador activado en Discord)

## 🚀 Uso

### Modo Desarrollo

Ejecuta el bot en modo desarrollo con recarga automática:

```bash
npm run dev
```

### Modo Producción

Para ejecutar en producción, primero compila el código TypeScript:

```bash
npx tsc
node dist/index.js
```

## 📚 Biblioteca de Mensajes

El proyecto utiliza una **biblioteca centralizada de mensajes** (`src/infrastructure/config/messages.ts`) para mantener todos los textos del bot en un solo lugar.

### Agregar Nuevos Mensajes

Para agregar un nuevo mensaje:

```typescript
// src/infrastructure/config/messages.ts
export const messages = {
  // ... mensajes existentes
  miNuevoMensaje: (param: string) => `Texto con ${param}`,
};
```

Luego úsalo en tus Use Cases o servicios:

```typescript
import { messages } from "../../infrastructure/config/messages";

this.logger.log(messages.miNuevoMensaje("valor"));
```

### Ventajas

- ✅ **Centralización**: Todos los mensajes en un solo archivo
- ✅ **Mantenibilidad**: Fácil de actualizar textos sin tocar lógica
- ✅ **Reutilización**: Evita duplicación de strings
- ✅ **Internacionalización**: Base para futura traducción

## 👨‍💻 Desarrollo

### Agregar un Nuevo Caso de Uso

1. **Crea el caso de uso** en `src/application/use-cases/`:
   ```typescript
   // src/application/use-cases/MiNuevoUseCase.ts
   import { ILogger } from "../../domain/interfaces/ILogger";

   export class MiNuevoUseCase {
     constructor(private logger: ILogger) {}

     async execute(/* parámetros */): Promise<void> {
       // Lógica del caso de uso
     }
   }
   ```

2. **Crea el event handler** en `src/presentation/events/`:
   ```typescript
   // src/presentation/events/miEvento.ts
   import { MiNuevoUseCase } from "../../application/use-cases/MiNuevoUseCase";

   export const miEventoHandler = (useCase: MiNuevoUseCase) => {
     return async (/* parámetros del evento */) => {
       await useCase.execute(/* parámetros */);
     };
   };
   ```

3. **Registra el handler** en `src/app.ts`:
   ```typescript
   // En el método initialize()
   const miNuevoUseCase = new MiNuevoUseCase(this.logger);
   this.client.on('nombreDelEvento', miEventoHandler(miNuevoUseCase));
   ```

### Agregar una Nueva Interfaz

Si necesitas abstraer un servicio externo:

1. **Define la interfaz** en `src/domain/interfaces/`:
   ```typescript
   export interface IMiServicio {
     metodo(): void;
   }
   ```

2. **Implementa la interfaz** en `src/infrastructure/services/`:
   ```typescript
   import { IMiServicio } from "../../domain/interfaces/IMiServicio";

   export class MiServicioImpl implements IMiServicio {
     metodo(): void {
       // Implementación
     }
   }
   ```

### Principios a Seguir

- **Dependency Inversion**: Las capas internas no deben depender de las externas
- **Single Responsibility**: Cada clase debe tener una única responsabilidad
- **Separation of Concerns**: Mantén la lógica de negocio separada de los detalles técnicos
- **Dependency Injection**: Inyecta dependencias a través del constructor

## 📝 Scripts Disponibles

- `npm run dev`: Ejecuta el bot en modo desarrollo con recarga automática
- `npm test`: Ejecuta los tests (por implementar)
- `npx tsc --noEmit`: Verifica errores de TypeScript sin compilar

## 🤝 Contribuir

1. Crea una rama para tu feature: `git checkout -b feature/nueva-funcionalidad`
2. Realiza tus cambios siguiendo la arquitectura establecida
3. Asegúrate de que no haya errores de TypeScript: `npx tsc --noEmit`
4. Commit tus cambios: `git commit -m 'Agrega nueva funcionalidad'`
5. Push a la rama: `git push origin feature/nueva-funcionalidad`
6. Abre un Pull Request

## 📄 Licencia

ISC

---

**Nota**: Este proyecto está diseñado con Clean Architecture para facilitar el mantenimiento y la escalabilidad. Si eres nuevo en el proyecto, tómate el tiempo para entender la estructura de capas antes de hacer cambios.
