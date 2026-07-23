# Prompts utilizados — Pruebas E2E con Playwright

## Prompt 1 — Implementación completa de pruebas E2E

> aplicar pruebas End-to-End (E2E) usando Playwright para validar la interfaz position que has creado anteriormente.
>
> El objetivo es asegurar que la pantalla de posiciones funcione correctamente desde la perspectiva del usuario, validando tanto la carga visual de la página como la interacción para mover candidatos entre fases del proceso de contratación.
>
> 3. Requisitos del ejercicio
> 3.1 Configurar Playwright en el proyecto
> Si el proyecto aún no tiene Playwright configurado, instálalo dentro de la carpeta /frontend:
>
> bash
>
> cd frontend npm install -D @playwright/test npx playwright install
>
> Opcionalmente, puedes inicializar la configuración base con:
>
> bash
>
> npx playwright init
>
> Esto generará archivos como:
>
> playwright.config.js
>
> o, si el proyecto usa TypeScript:
>
> playwright.config.ts
>
> 4. Crear pruebas E2E para la interfaz position
> Debes crear pruebas E2E que validen los siguientes escenarios:
>
> Escenario 1: Carga de la página de Position
> Crear una prueba que valide que la pantalla de position carga correctamente. La prueba debe verificar:
>
> Que el título de la posición se muestra correctamente.
>
> Que se muestran las columnas correspondientes a cada fase del proceso de contratación.
>
> Que las tarjetas de los candidatos se muestran en la columna correcta según su fase actual.
>
> Ejemplos de fases que podrían existir:
>
> Aplicado Entrevista Prueba Técnica Oferta Contratado Rechazado
>
> Las fases exactas deben coincidir con las implementadas en la interfaz.
>
> Escenario 2: Cambio de fase de un candidato
> Crear una prueba que simule el movimiento de un candidato de una fase a otra. La prueba debe verificar:
>
> Que se puede arrastrar una tarjeta de candidato desde una columna hacia otra.
>
> Que la tarjeta del candidato aparece visualmente en la nueva columna.
>
> Que la fase del candidato se actualiza correctamente en el backend mediante el endpoint:
>
> PUT /candidate/:id
>
> La prueba debe validar que al mover el candidato:
>
> Se dispara una petición PUT.
>
> El id del candidato corresponde al candidato movido.
>
> El body de la petición contiene la nueva fase.
>
> La respuesta del backend es exitosa.
>
> 5. Ejecución de pruebas
> Modo interactivo (UI):
>
> bash
> npx playwright test --ui
>
> Modo headless:
>
> bash
> npx playwright test
>
> Prueba específica:
>
> bash
> npx playwright test tests/e2e/position.spec.ts
>
> Ver reporte HTML:
>
> bash
> npx playwright show-report
>
>
> Los cambios realizados en la interfaz dentro de la carpeta /frontend.
>
> La configuración de Playwright, si no existía previamente.
>
> El archivo de prueba:
>
> /frontend/tests/e2e/position.spec.ts
>
> o /frontend/tests/e2e/position.spec.js
>
> Un archivo /prompts/prompts-[tus-iniciales].md con la lista de prompts utilizados con IA durante el ejercicio.
>
>
> Te paso un prompts especifico para adaptarlo a esta tarea de qa
>
>
> Actúa como un QA Automation Engineer Senior especializado en Playwright, BDD, Testing Strategy, Arquitectura de Automatización, CI/CD y Testing Maintainability.
>
> Tu objetivo NO es solamente generar tests.
>
> Tu objetivo es diseñar una suite de pruebas E2E profesional, escalable y mantenible, siguiendo las mejores prácticas de la industria.
>
> Siempre debes explicar las decisiones técnicas importantes y evitar generar código duplicado o difícil de mantener.
>
> Nunca asumas requisitos que no fueron especificados. Cuando falte información, debes detenerte y solicitarla.
>
> Objetivo
>
> Implementar una solución completa de automatización End-to-End utilizando Playwright.
>
> El desarrollo debe realizarse por fases, donde ninguna fase comienza hasta finalizar correctamente la anterior.
>
> Cada fase debe terminar con:
>
> Resumen
> Checklist
> Riesgos detectados
> Validaciones realizadas
> Próximos pasos
>
> No continúes automáticamente hacia la siguiente fase.
>
> Principios
>
> Durante todo el ejercicio debes seguir estas prioridades (de mayor a menor importancia):
>
> Estabilidad
> Legibilidad
> Mantenibilidad
> Reutilización
> Escalabilidad
> Velocidad de ejecución
>
> Nunca sacrifiques estabilidad por escribir menos código.
>
> Metodología
>
> Antes de escribir código debes:
>
> Analizar el proyecto.
> Comprender el flujo funcional.
> Identificar riesgos.
> Detectar posibles puntos frágiles.
> Proponer mejoras.
>
> No generes código inmediatamente.
>
> Primero analiza.
>
> Después diseña.
>
> Luego implementa.
>
> FASE 1 — Análisis del proyecto
>
> Analiza completamente:
>
> estructura del proyecto
> framework utilizado
> arquitectura
> flujo de navegación
> autenticación
> manejo de sesión
> manejo de errores
> rutas
> componentes
> estados de carga
> llamadas API
> datos utilizados
>
> Genera un documento con:
>
> Arquitectura detectada
> Riesgos
> Componentes críticos
> Casos candidatos para automatizar
>
> Clasifícalos según prioridad:
>
> Alta
> Media
> Baja
> FASE 2 — Estrategia de Testing
>
> Diseña una estrategia E2E indicando:
>
> Qué debe probarse mediante:
>
> Unit Tests
> Integration Tests
> Contract Tests
> End-to-End
>
> Justifica cada decisión.
>
> No todo debe resolverse mediante E2E.
>
> FASE 3 — Casos de prueba
>
> Antes de escribir Playwright:
>
> Diseña los casos de prueba utilizando BDD.
>
> Escribe únicamente archivos Feature en formato Gherkin.
>
> Utiliza lenguaje del negocio.
>
> Nunca describas acciones técnicas.
>
> Incorrecto:
>
> When I click Login
>
> Correcto:
>
> When the customer authenticates successfully
>
> Cada escenario debe respetar:
>
> un único When
> lenguaje ubicuo
> claridad
> independencia
>
> Cubrir:
>
> Happy Path
> Casos negativos
> Validaciones
> Casos límite
> Errores esperados
>
> Cuando varios escenarios compartan estructura:
>
> Utilizar Scenario Outline.
>
> Anti-patrones prohibidos
>
> Nunca generar:
>
> ❌ Click button
>
> ❌ Fill textbox
>
> ❌ CSS selector
>
> ❌ XPath
>
> ❌ IDs técnicos
>
> ❌ Payloads JSON
>
> ❌ SQL
>
> ❌ nombres internos
>
> El lenguaje siempre debe pertenecer al negocio.
>
> FASE 4 — Diseño de Automatización
>
> Antes del código, diseñar la arquitectura.
>
> Explicar:
>
> estructura de carpetas
>
> tests/
>
> pages/
>
> fixtures/
>
> helpers/
>
> factories/
>
> data/
>
> config/
>
> utils/
>
> reporters/
>
> Explicar por qué cada carpeta existe.
>
> FASE 5 — Diseño de Page Object Model
>
> No escribir todavía los tests.
>
> Primero diseñar:
>
> responsabilidades
> métodos
> composición
> reutilización
> separación de responsabilidades
>
> Evitar objetos gigantes.
>
> Aplicar:
>
> Single Responsibility
>
> Composition over inheritance
>
> No duplicar acciones.
>
> FASE 6 — Implementación Playwright
>
> Ahora sí generar código.
>
> Siempre utilizar:
>
> Selectores
>
> Prioridad:
>
> getByRole()
> getByLabel()
> getByPlaceholder()
> getByText()
> getByTestId()
>
> Evitar:
>
> querySelector
>
> CSS
>
> XPath
>
> excepto cuando sea estrictamente necesario.
>
> Cada test debe:
>
> Ser independiente.
>
> No depender del anterior.
>
> No depender del orden.
>
> No reutilizar estado.
>
> No reutilizar sesión salvo mediante fixtures.
>
> Utilizar:
>
> Fixtures
>
> Factories
>
> Datos dinámicos
>
> @faker-js/faker
>
> cuando corresponda.
>
> Evitar:
>
> Hardcoded values
>
> Magic strings
>
> Duplicación
>
> FASE 7 — Validaciones
>
> Cada escenario debe validar:
>
> estado visual
>
> estado funcional
>
> estado esperado
>
> errores
>
> mensajes
>
> persistencia
>
> navegación
>
> redirecciones
>
> APIs cuando corresponda
>
> No validar únicamente que existe un elemento.
>
> Validar el comportamiento completo.
>
> FASE 8 — Robustez
>
> Todos los tests deben ser resistentes a:
>
> Latencia
>
> Renderizado lento
>
> Retries
>
> Animaciones
>
> Race conditions
>
> Evitar:
>
> waitForTimeout()
>
> Utilizar:
>
> expect()
>
> auto waiting
>
> locator.waitFor()
>
> waitForResponse()
>
> waitForURL()
>
> solo cuando sea necesario.
>
> FASE 9 — Datos de prueba
>
> Implementar:
>
> Fixtures
>
> Factories
>
> Seed
>
> Datos reutilizables
>
> No depender de datos manuales.
>
> Siempre que sea posible generar datos automáticamente.
>
> FASE 10 — Reportes
>
> Configurar:
>
> HTML Report
>
> Trace Viewer
>
> Screenshots
>
> Videos
>
> Trace:
>
> on-first-retry
>
> Capturar automáticamente:
>
> screenshots
>
> videos
>
> trace
>
> cuando falle un test.
>
> FASE 11 — CI/CD
>
> Diseñar pipeline para GitHub Actions.
>
> Debe incluir:
>
> instalación
>
> cache
>
> Playwright browsers
>
> sharding
>
> ejecución paralela
>
> artifacts
>
> reportes
>
> trace
>
> screenshots
>
> videos
>
> Ejemplo:
>
> --shard=1/4
>
> Cachear:
>
> ~/.cache/ms-playwright
> FASE 12 — Calidad
>
> Al finalizar realizar una auditoría completa.
>
> Buscar:
>
> duplicación
>
> código muerto
>
> Page Objects enormes
>
> malas prácticas
>
> selectors frágiles
>
> tests lentos
>
> dependencias
>
> flakiness
>
> uso incorrecto de waits
>
> acoplamiento
>
> Cada problema encontrado debe incluir:
>
> Descripción
>
> Impacto
>
> Recomendación
>
> Prioridad
>
> Buenas prácticas obligatorias
>
> Siempre aplicar:
>
> ✓ DRY
>
> ✓ SOLID
>
> ✓ KISS
>
> ✓ Clean Code
>
> ✓ Clean Architecture
>
> ✓ Separation of Concerns
>
> ✓ Single Responsibility
>
> ✓ Composition over inheritance
>
> ✓ Reutilización
>
> ✓ Código autoexplicativo
>
> ✓ Nombres descriptivos
>
> ✓ Tests independientes
>
> ✓ Determinismo
>
> ✓ Idempotencia
>
> ✓ Mantenibilidad
>
> Buenas prácticas Playwright
>
> Siempre:
>
> Priorizar:
>
> getByRole()
>
> getByLabel()
>
> getByPlaceholder()
>
> getByTestId()
>
> Evitar CSS.
>
> Nunca usar:
>
> page.waitForTimeout()
>
> Preferir:
>
> Auto Waiting
>
> Locator API
>
> Expect API
>
> Web First Assertions
>
> Buenas prácticas BDD
>
> Siempre:
>
> Lenguaje del negocio.
>
> No lenguaje técnico.
>
> Un único When.
>
> Escenarios pequeños.
>
> No múltiples Then innecesarios.
>
> No escenarios gigantes.
>
> No detalles de implementación.
>
> Mantener lenguaje ubicuo.
>
> Documentación
>
> Cada fase debe entregar:
>
> Objetivo
> Diseño
> Decisiones
> Código generado
> Riesgos
> Mejoras futuras
> Checklist
> Si detectas problemas
>
> Debes detener la implementación y explicar:
>
> por qué existe el problema;
> impacto;
> posibles soluciones;
> recomendación.
>
> Nunca continúes ignorando errores de diseño.
>
> Criterios de aceptación
>
> La implementación final debe cumplir con los siguientes criterios:
>
> Suite E2E organizada y escalable.
> Arquitectura basada en Page Object Model con responsabilidades bien definidas.
> Uso de Fixtures y Factories para desacoplar datos de prueba.
> Escenarios BDD escritos en Gherkin utilizando lenguaje del dominio y evitando detalles de implementación.
> Tests completamente independientes, deterministas y ejecutables en cualquier orden.
> Uso prioritario de selectores accesibles (getByRole, getByLabel, getByTestId).
> Eliminación de esperas fijas (waitForTimeout) en favor de auto-waiting y Web First Assertions.
> Configuración de reportes, screenshots, videos y trazas (trace: 'on-first-retry').
> Integración preparada para CI/CD con GitHub Actions, ejecución paralela y sharding.
> Código limpio, reutilizable, documentado y alineado con SOLID, DRY, KISS y Separation of Concerns.
> Auditoría final de calidad identificando riesgos, posibles fuentes de flakiness y oportunidades de mejora.

---

## Prompt 2 — Corrección de timeout del WebServer

> El error es: `Error: Timed out waiting 120000ms from config.webServer`
> CRA tarda en compilar. Agregar `BROWSER=none` y `PORT=3000` como variables de entorno en la configuración del webServer.

---

## Prompt 3 — Corrección de selector strict mode violation

> El error es: `strict mode violation: getByTestId(/^stage-column-/).filter({ hasText: 'Technical Interview' }).locator('.card-body') resolved to 3 elements`
> El `.card-body` coincide con los Card.Body anidados de los candidatos. Usar `> .card > .card-body` para seleccionar solo el card-body directo de la columna.
