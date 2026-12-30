# Adaptive engineering and evaluation review — morafeminina

2026-12-15 | Documentary review / PROPOSED / tests NOT_RUN. Scope: repository entrypoint and open PR metadata; not a full source, runtime or security audit. No change to existing release/requirements.

## Observed baseline
README.md: storefront product brief, physical retail catalog, contact/WhatsApp and no online checkout in first version; details are requirements, not implementation proof.

## Method selection and rationale
Use lightweight discovery/ATDD and human-centered visual prototypes; validate actual customer journey, responsive accessible design, content authority and links. Contract tests for catalog data and routing if implemented; no heavyweight ERP methods or fixed screenshot-only acceptance.

## Candidate qualification scenarios
A customer selects category/item and reaches correct approved contact route without payment; missing price/stock remains unknown rather than invented. Validate keyboard/mobile, empty catalog, broken image fallback and factual content with owner. Distinguish implemented versus proposed feature after code inspection.

## Boundaries and next evidence
No personal/business details copied into audit. Do not invent ratings, prices, channels or images; authorized content only. No online deployment or payment addition in this PR.

## Adaptive lifecycle decision
Before material discovery, development, audit, correction or promotion inspect actual code, requirements, tests, prior decisions and risk. Compare current approach, alternative approaches (including novel ones), hybrid and simplification/no change. Research up-to-date primary sources when it can change a material decision; record date/version, evidence, fit, cost and limitations; if unavailable or unauthorized say so. No fixed methodology registry, mandatory TDD or indiscriminate removal of deterministic checks. Audit whether tests protect a capability or essential contract; accept alternate valid solutions; preserve approved criteria/frozen regressions, test negative and benign controls, distinguish real execution from mock, and qualify the grader. Reassess when evidence changes. Use the smallest sufficient process; no new dependencies, universal gate or metric-count target. All proposed examples NOT_RUN.

## Research leads (recheck at adoption)
- https://agilealliance.org/glossary/atdd/
- https://www.w3.org/WAI/test-evaluate/

## Storefront scope and user verification (NOT_RUN)

Confirm whether the repository is a brief or actual site before defining a test target. For an implemented catalogue, use fictional approved entries and verify visible name, category, contact destination and responsive/keyboard navigation against the brief. Alternative layouts are valid; invented stock/prices, broken contact link or misleading checkout claims fail. If only a brief exists, record design readiness rather than browser PASS. Owner approves factual content and asset rights. No deployment or external communication. [W3C WAI](https://www.w3.org/WAI/test-evaluate/).

### Auditoria de contrato do componente de contato (2026-12-15)

Baseline `2d9e03532db3011379761d732e841d9ea55b61b6`, 143 blobs. [src/components/WhatsAppLink.tsx](https://github.com/Soturine/morafeminina/blob/2d9e03532db3011379761d732e841d9ea55b61b6/src/components/WhatsAppLink.tsx) gera href por whatsappUrl(message), target/rel, tracking de clique e espalha props depois de onClick/href/rel. Essa ordem permite overrides por consumidor, mas não prova bug; confirmar se override é API intencional e revisar usos, helpers e política de analytics. Não alterar comportamento por preferência de componente.

Proposta: testar URL com mensagem especial e Unicode, rótulo acessível, segurança de abertura externa e comportamento explícito de props customizadas; verificar que navegação/analytics respeitam intenção, consentimento e ausência de dados sensíveis, sem chamar WhatsApp real. Para catálogo, navegação e imagens, validar jornadas em viewports e teclado com fixtures, não snapshot idêntico de DOM. Estabelecer fonte de verdade de produtos/contatos e aprovação antes de produção. Alternativas: manter componente, documentar overrides ou compor handlers com contrato, se lacuna confirmada. Escolher testes de unidade para helpers, componente por comportamento e E2E local para fluxos. Pesquisar [WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/), [Testing Library guiding principles](https://testing-library.com/docs/guiding-principles/) e tecnologia atual. Sem execução ou publicação. NOT_RUN.
