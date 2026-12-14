## Architecture

hexagonal-framework-demo/
│
├── src/
│   │
│   ├── domain/
│   │
│   ├── application/
│   │   ├── ports/
│   │   │   └── AuthenticationPort.ts
│   │   │
│   │   └── use-cases/
│   │       └── LoginUseCase.ts
│   │
│   └── infrastructure/
│       ├── adapters/
│       │   └── SauceDemoAuthenticationAdapter.ts
│       │
│       └── config/
│           └── DependencyContainer.ts
│
├── test-data/
│
├── specs/
│   └── login.e2e.ts
│
├── node_modules/
│
├── package.json
├── package-lock.json
├── tsconfig.json
└── wdio.conf.ts

## Framework
![alt text](image.png)

## Context
L'architecture hexagonale (Ports & Adapters) est particulièrement intéressante lorsqu'on développe un framework d'automatisation complexe, évolutif et destiné à durer plusieurs années.

Elle devient pertinente lorsque l'on veut rendre le cœur du framework indépendant des outils techniques.
1. Dans quels contextes la privilégier ?
1. Framework multi-technologies
Par exemple, on doit automatiser :
- Une application web avec WebdriverIO.
- Une application mobile avec Appium.
- Des API avec Axios ou Supertest.
- Une application desktop avec un autre outil.
on peut conserver les mêmes cas d'utilisation métier et développer des adaptateurs différents.
2. Migration d'outils techniques
Imaginons que ton entreprise décide de remplacer WebdriverIO par Playwright.

Avec une architecture classique, le changement peut impacter beaucoup de composants.

Avec l'architecture hexagonale :
- Le Use Case reste inchangé.
- Le Port reste inchangé.
- On développe un nouvel Adapter Playwright.
- On modifie le point d'assemblage pour injecter ce nouvel adapter.
3. Framework partagé entre plusieurs équipes
C'est pertinent lorsque plusieurs équipes utilisent le même framework avec :
- Différentes applications.
- Différents environnements.
- Différents outils d'automatisation.
- Des besoins de tests différents.
4. Tests indépendants des outils techniques
On peut tester les Use Cases sans démarrer Chrome ou Appium, en injectant un faux adaptateur (Mock ou Fake).

Cela permet de tester rapidement la logique applicative.