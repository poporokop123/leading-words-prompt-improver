### Domain jargon

- [14. Software architecture and design (50)](#14-software-architecture-and-design-50)
- [15. Agile delivery and team practices (45)](#15-agile-delivery-and-team-practices-45)
- [16. Code craft and refactoring (40)](#16-code-craft-and-refactoring-40)
- [17. Testing and quality assurance (43)](#17-testing-and-quality-assurance-43)
- [18. DevOps, SRE and incident response (39)](#18-devops-sre-and-incident-response-39)
- [19. Distributed systems and databases (35)](#19-distributed-systems-and-databases-35)
- [20. Security and privacy (48)](#20-security-and-privacy-48)
- [21. Frontend, web and mobile development (47)](#21-frontend-web-and-mobile-development-47)
- [22. Data engineering and warehousing (39)](#22-data-engineering-and-warehousing-39)
- [23. SQL, BI and reporting (32)](#23-sql-bi-and-reporting-32)
- [24. Statistics and causal inference (46)](#24-statistics-and-causal-inference-46)
- [25. Machine learning and data science (44)](#25-machine-learning-and-data-science-44)
- [26. LLMs, prompting and AI agents (47)](#26-llms-prompting-and-ai-agents-47)
- [27. Product management (43)](#27-product-management-43)
- [28. UX, UI, design thinking and accessibility (38)](#28-ux-ui-design-thinking-and-accessibility-38)
- [29. Growth, marketing and advertising (43)](#29-growth-marketing-and-advertising-43)
- [30. Sales and customer success (41)](#30-sales-and-customer-success-41)
- [31. Customer support and customer experience (43)](#31-customer-support-and-customer-experience-43)
- [32. Finance and accounting (42)](#32-finance-and-accounting-42)
- [33. Business strategy and competition (35)](#33-business-strategy-and-competition-35)
- [34. Economics and game theory (41)](#34-economics-and-game-theory-41)
- [35. Two-sided marketplaces and gig platforms (34)](#35-two-sided-marketplaces-and-gig-platforms-34)
- [36. Operations, lean and supply chain (40)](#36-operations-lean-and-supply-chain-40)
- [37. Project and program management (40)](#37-project-and-program-management-40)
- [38. Leadership, management and hiring (40)](#38-leadership-management-and-hiring-40)
- [39. Negotiation, persuasion and rhetoric (44)](#39-negotiation-persuasion-and-rhetoric-44)
- [40. Cognitive biases and decision science (35)](#40-cognitive-biases-and-decision-science-35)
- [41. Management consulting and structured problem solving (27)](#41-management-consulting-and-structured-problem-solving-27)
- [42. Research methods and science (43)](#42-research-methods-and-science-43)
- [43. Journalism, editing and technical documentation (35)](#43-journalism-editing-and-technical-documentation-35)
- [44. Military, intelligence and crisis management (42)](#44-military-intelligence-and-crisis-management-42)
- [45. Medicine, aviation and safety-critical work (43)](#45-medicine-aviation-and-safety-critical-work-43)
- [46. Systems thinking and complexity (41)](#46-systems-thinking-and-complexity-41)
- [47. Mathematics and formal logic (43)](#47-mathematics-and-formal-logic-43)
- [48. Philosophy, argumentation and critical thinking (38)](#48-philosophy-argumentation-and-critical-thinking-38)
- [49. Law, compliance and risk (34)](#49-law-compliance-and-risk-34)
- [50. Education, learning and coaching (38)](#50-education-learning-and-coaching-38)
- [51. Engineering and quantitative estimation (34)](#51-engineering-and-quantitative-estimation-34)

## 14. Software architecture and design (50)

| Leading word | What it makes the agent do |
|---|---|
| adapter pattern | Wrap an incompatible interface in a converter so existing code can use it unchanged. |
| aggregate root | Route all changes to a cluster of objects through one entity that enforces its invariants. |
| anti-corruption layer | Wrap a legacy or external system in a translation layer so its model never leaks into yours. |
| API gateway | Route all client traffic through one entry point that handles auth, routing and rate limits. |
| BFF | Build a dedicated backend per client type that shapes data for that frontend's exact needs. ("Backend for frontend".) |
| big ball of mud | Recognize a system with no discernible structure and avoid adding more tangled, boundaryless code. |
| bounded context | Draw an explicit boundary where one domain model and its terms apply, and translate at the edges. |
| bulkhead | Isolate resources like thread pools or connections per dependency so one failing component cannot exhaust the rest. |
| C4 model | Describe the architecture in four zoom levels, from system context to containers, components and code. |
| CAP theorem | Choose explicitly between consistency and availability for behavior during a network partition. ("Consistency, availability and partition tolerance".) |
| circuit breaker | Stop calling a failing dependency after repeated errors and retry only after a cool-down period. |
| composition over inheritance | Assemble behavior from small collaborating objects instead of building deep class hierarchies. |
| consumer-driven contracts | Have each API consumer publish its expectations as tests that the provider must pass before release. |
| context map | Draw how bounded contexts relate and integrate, naming each relationship and which team owns each side. |
| Conway's law | Expect system boundaries to mirror team communication lines, and align team ownership with intended module boundaries. |
| CQRS | Split the write model that changes state from separate read models optimized for queries. ("Command query responsibility segregation".) |
| DDD | Model the software around the business domain, its language and boundaries, with domain experts shaping the design. ("Domain-driven design".) |
| dead letter queue | Route messages that repeatedly fail processing to a separate queue for inspection instead of retrying forever. |
| dependency injection | Pass collaborators into a component from outside instead of letting it construct them itself. |
| dependency inversion | Make high-level modules depend on abstractions they own, not on concrete low-level implementations. |
| distributed monolith | Flag services that must deploy together or share data, since they keep monolith coupling plus network costs. |
| domain event | Record each meaningful business occurrence as a named past-tense event that other parts of the system can react to. |
| event sourcing | Store every state change as an append-only event and rebuild current state by replaying events. |
| event-driven architecture | Have components communicate by emitting and reacting to events rather than calling each other directly. |
| eventual consistency | Accept that replicas converge after a delay and design reads and UX to tolerate stale data. |
| facade pattern | Hide a complex subsystem behind one simple interface that covers the common use cases. |
| fitness function | Write automated checks that verify an architectural property, like dependency rules or latency, on every build. |
| hexagonal architecture | Keep domain logic at the core and reach databases, APIs and UIs only through ports and adapters. |
| high cohesion | Group code that changes together for the same reason into the same module. |
| Hyrum's law | Assume every observable behavior of an API will be depended on by someone, so change it carefully. |
| interface segregation | Split large interfaces into small client-specific ones so no caller depends on methods it never uses. |
| law of Demeter | Let each object talk only to its direct collaborators instead of chaining calls through their internals. |
| layered architecture | Organize code into presentation, application, domain and data layers that call only downward. |
| leaky abstraction | Spot where an abstraction forces callers to know its hidden internals, and fix or document that leak. |
| Liskov substitution | Ensure every subtype can replace its base type without breaking callers' expectations or contracts. |
| loose coupling | Minimize what each module knows about others so one can change without forcing changes elsewhere. |
| microservices | Split the system into small independently deployable services, each owning its own data and business capability. |
| modular monolith | Ship one deployable unit but enforce strict module boundaries with explicit interfaces between them. |
| observer pattern | Let subjects notify registered subscribers of changes without knowing who those subscribers are. |
| open-closed principle | Add new behavior by extending modules through new code rather than editing existing working code. |
| publish-subscribe | Have producers emit messages to a topic so any number of consumers receive them without knowing each other. |
| repository pattern | Access stored domain objects through a collection-like interface that hides queries and persistence details. |
| saga pattern | Coordinate a multi-service transaction as local steps, each with a compensating action to undo it. |
| SOLID | Apply the five object-oriented design principles to keep classes focused, extensible, substitutable and loosely coupled. ("Single responsibility, open-closed, Liskov substitution, interface segregation, dependency inversion".) |
| strategy pattern | Put interchangeable algorithms behind a common interface and select one at runtime instead of branching. |
| transactional outbox | Save outgoing events to an outbox table in the same transaction as the state change, then publish separately. |
| twelve-factor app | Build the service to keep config in the environment, run stateless processes and treat backing services as attachable resources. |
| ubiquitous language | Use the same domain terms in code, docs and conversations with experts, and rename code that drifts. |
| value object | Model immutable concepts compared by their attributes rather than identity, such as money or date ranges. |
| vertical slice | Build one thin feature through every layer, from interface to database, before starting the next feature. |

## 15. Agile delivery and team practices (45)

| Leading word | What it makes the agent do |
|---|---|
| atomic commits | Make each commit one self-contained logical change that builds and passes tests on its own. |
| backlog refinement | Review upcoming items to clarify them, split them, estimate them and reorder them before planning. |
| blue-green deployment | Release to an idle copy of production, then switch traffic over and keep the old copy for instant fallback. |
| Boy Scout rule | Leave every file you touch a little cleaner than you found it. |
| burndown chart | Plot remaining work against time each day to show whether the iteration will finish on schedule. |
| continuous delivery | Keep the mainline releasable at all times so any passing build could ship to production on demand. |
| continuous deployment | Release every change that passes the automated pipeline straight to production without a manual approval step. |
| continuous integration | Merge work into the shared mainline often and run the automated build and tests on every merge. |
| Conventional Commits | Prefix each commit message with a type such as feat or fix, an optional scope and a short summary. |
| cumulative flow diagram | Chart item counts per workflow state over time to spot bottlenecks, growing queues and unstable flow. |
| cycle time | Measure the elapsed time from when work starts on an item until it is done. |
| daily standup | Hold a short daily sync where each person shares progress, next steps and blockers toward the goal. |
| definition of ready | Check that an item is clear, sized and unblocked before the team commits to start it. |
| deployment pipeline | Route every change through the same automated stages of build, test and release before it reaches production. |
| DORA metrics | Track deployment frequency, lead time for changes, change failure rate and time to restore service. ("DevOps Research and Assessment metrics".) |
| epic | Group related user stories under one large goal that spans several sprints and track it as a unit. |
| GitFlow | Keep long-lived main and develop branches, merging feature branches into develop and cutting release and hotfix branches. |
| INVEST | Check each story is independent, negotiable, valuable, estimable, small and testable before accepting it. ("Independent, negotiable, valuable, estimable, small, testable".) |
| kanban | Visualize work as cards moving across board columns and limit work in progress to keep flow steady. |
| lead time | Measure the elapsed time from when an item is requested until it is delivered to the user. |
| Little's law | Reduce work in progress to shorten cycle time, since average cycle time equals WIP divided by throughput. |
| mob programming | Have the whole team work on one task at one screen, rotating who types at short intervals. |
| MTTR | Measure and reduce the average time it takes to restore service after a failure. ("Mean time to restore".) |
| pair programming | Have two people write code together at one workstation, one typing and one reviewing, switching roles often. |
| planning poker | Have each estimator reveal a size at the same time, then discuss the outliers before agreeing. |
| pull system | Start new work only when there is free capacity downstream instead of pushing work onto people. |
| Scrum | Run work in fixed-length sprints with a product owner, scrum master, planning, review and retrospective. |
| semantic versioning | Bump the major version for breaking changes, minor for new features and patch for fixes. |
| shift left | Move testing, security and quality checks earlier in the process, close to when code is written. |
| small batches | Ship work in small increments so each change is easy to review, test and roll back. |
| sprint goal | State one objective for the iteration and judge every task by whether it serves that objective. |
| sprint review | Demo the increment built this sprint to stakeholders and adjust the backlog based on their feedback. |
| stop the line | Halt new work the moment a defect or broken build appears and fix it before continuing. |
| story mapping | Arrange user activities left to right and stack stories beneath them to plan releases by user journey. |
| story points | Estimate work by relative size and complexity compared with other items, not by hours. |
| story splitting | Break a large story into smaller ones that each still deliver user value on their own. |
| sustainable pace | Plan work a team can keep up indefinitely without overtime, crunch or burnout. |
| swarming | Put the whole team on the single most important unfinished item until it is done. |
| t-shirt sizing | Sort work into rough size buckets like small, medium and large for quick early estimates. |
| technical debt | Record shortcuts taken in the code as debt with a cost, and plan time to pay it down. |
| three amigos | Have business, development and testing perspectives review a story together before work starts. |
| throughput | Count how many work items finish per time period and use that count to forecast delivery. |
| trunk-based development | Commit small changes to the main branch at least daily instead of keeping long-lived feature branches. |
| value stream mapping | Map every step from request to delivery, measuring work and wait time to find the waste. |
| velocity | Forecast how much work fits in the next iteration from the amount the team actually finished recently. |

## 16. Code craft and refactoring (40)

| Leading word | What it makes the agent do |
|---|---|
| anemic domain model | Flag domain objects that hold only data and move the logic acting on them back onto them. |
| branch by abstraction | Put an abstraction in front of old code, build the replacement behind it, then switch over gradually. |
| characterization test | Write tests that pin down the current behavior of legacy code before changing it. |
| code smell | Flag surface patterns that hint at deeper design problems and treat them as prompts to refactor. |
| command-query separation | Make each method either change state or return data, never both. |
| cyclomatic complexity | Count independent paths through a function and simplify branching when the count is high. |
| data clumps | Find fields or parameters that always travel together and group them into one named type. |
| dead code | Find and delete code that never runs or whose results are never used. |
| dependency inversion principle | Make high-level modules depend on abstractions, not concrete low-level implementations. |
| divergent change | Flag a module that must be edited for many unrelated reasons and split it by reason. |
| duck typing | Rely on whether an object has the needed methods rather than on its declared type. |
| encapsulation | Hide internal state behind a small public interface so callers cannot depend on implementation details. |
| extract method | Pull a coherent block of code into its own well-named function and call it. |
| feature envy | Move a method to the class whose data it uses most. |
| flag argument | Replace a boolean parameter that switches behavior with separate, clearly named functions. |
| functional core, imperative shell | Keep decisions in pure functions and push I/O and side effects into a thin outer layer. |
| god object | Split any class that knows or does too much into smaller focused collaborators. |
| immutability | Create new values instead of mutating existing objects or shared state. |
| intention-revealing name | Name variables and functions for what they mean or do, not how they work. |
| interface segregation principle | Split broad interfaces into small, client-specific ones so no caller depends on methods it never uses. |
| lazy evaluation | Defer computing a value until the moment it is actually needed. |
| Liskov substitution principle | Ensure every subtype can replace its parent type without breaking callers. |
| long parameter list | Shorten long argument lists by grouping related parameters into an object or splitting the function. |
| magic number | Replace unexplained literal values with named constants that state their meaning. |
| make illegal states unrepresentable | Design types so invalid combinations of data cannot be constructed at all. |
| memoize | Cache a function's results by its inputs so repeated calls skip recomputation. |
| Mikado method | Attempt the goal change, note what breaks, revert, then fix prerequisites leaf-first in small safe steps. |
| null object pattern | Return a harmless do-nothing object instead of null so callers skip null checks. |
| parse, don't validate | Turn raw input into a typed structure at the boundary so later code needs no rechecks. |
| premature optimization | Write clear code first and optimize only after measurement shows a real bottleneck. |
| preparatory refactoring | Reshape existing code first so the planned feature becomes an easy, small change. |
| primitive obsession | Wrap raw strings and numbers that carry domain meaning in small dedicated types. |
| principle of least astonishment | Make code behave the way a reader would expect from its name and context. |
| replace conditional with polymorphism | Swap type-based if or switch chains for subclasses or strategies that each handle one case. |
| rule of three | Allow one duplicate and extract a shared abstraction only when the third copy appears. |
| seam | Find a place where behavior can be swapped for testing without editing the code there. |
| shotgun surgery | Consolidate logic so one change no longer requires small edits across many files. |
| single level of abstraction | Keep every statement in a function at the same level of abstraction, extracting lower-level detail into helpers. |
| tell, don't ask | Ask objects to perform behavior instead of pulling their data out and deciding for them. |
| temporal coupling | Flag calls that must happen in a hidden order and redesign so the order is enforced or unnecessary. |

## 17. Testing and quality assurance (43)

| Leading word | What it makes the agent do |
|---|---|
| arrange-act-assert | Structure each test as setup, one action, then checks, keeping the three parts visibly separate. |
| ATDD | Agree executable acceptance tests with business stakeholders before coding, then build until they pass. ("Acceptance test-driven development".) |
| BDD | Describe behavior as plain-language scenarios agreed with stakeholders, then turn them into executable tests. ("Behavior-driven development".) |
| black-box testing | Design tests from the specification and observable behavior only, ignoring the internal code. |
| boundary value analysis | Test values at, just below and just above each limit, where off-by-one bugs cluster. |
| branch coverage | Measure whether tests exercise both outcomes of every decision point, then add tests for missed branches. |
| chaos engineering | Inject controlled failures into a running system to test whether it stays resilient, then fix weaknesses found. |
| contract test | Verify that a consumer and provider agree on request and response shapes without running both together. |
| decision table testing | Tabulate every combination of conditions against expected actions and write one test per rule. |
| dummy | Pass a placeholder object that fills a required parameter but is never actually used by the test. |
| end-to-end test | Drive the whole system through its real user interface or API to confirm a complete user journey. |
| equivalence partitioning | Group inputs into classes that behave alike and test one representative value from each class. |
| error guessing | Use experience of past defects to list likely mistakes and write tests that target them. |
| exploratory testing | Investigate the software hands-on without a script, designing each next test from what was just learned. |
| fake | Use a lightweight working implementation, such as an in-memory database, instead of the real dependency. |
| given-when-then | Write each test or scenario as preconditions, the triggering action, then the expected observable outcome. |
| hermetic test | Make each test self-contained with no outside network, clock or shared state so results are reproducible. |
| humble object | Move logic out of hard-to-test code such as UI or I/O, leaving a shell too thin to need tests. |
| integration test | Test that real components work together correctly across their actual boundaries, such as a database. |
| load testing | Apply expected and peak traffic to measure response times, throughput and errors under realistic demand. |
| MC/DC | Prove each condition in every decision independently affects its outcome by toggling one condition while holding the others fixed. ("Modified condition/decision coverage".) |
| metamorphic testing | Check that known relations hold between outputs of transformed inputs when no exact expected output is known. |
| mock | Use a stand-in that verifies the expected calls were made with the expected arguments. |
| mutation testing | Inject small deliberate bugs into the code and check that the test suite catches each one. |
| negative testing | Feed invalid, malformed or unexpected input and confirm the system rejects it cleanly. |
| pairwise testing | Cover every pair of parameter values with a small set of combinations instead of all permutations. |
| parameterized test | Write one test body and run it over a table of inputs and expected outputs. |
| property-based testing | State invariants that must hold for all inputs and let a generator search for counterexamples. |
| risk-based testing | Spend testing effort in proportion to each area's likelihood of failure and cost of failure. |
| soak test | Run the system under sustained load for hours to expose memory leaks and slow degradation. |
| spy | Wrap a dependency to record how it was called, then assert on those recorded calls afterward. |
| state transition testing | Model the system's states and events, then test every valid and invalid transition between them. |
| stress test | Push the system past its expected peak load to find its breaking point and how it fails. |
| stub | Use a stand-in that returns canned answers so the test controls indirect inputs. |
| test data builder | Build test inputs with a fluent builder holding safe defaults, overriding only the fields each test cares about. |
| test double | Replace a real dependency with a controlled stand-in so the test isolates the unit under test. |
| test fixture | Set up a known, repeatable baseline of data and state that tests start from. |
| test oracle | Define the trusted source that decides whether an output is correct before writing assertions. |
| test pyramid | Write many fast unit tests, fewer integration tests and only a handful of slow end-to-end tests. |
| test smell | Flag tests that are brittle, slow, obscure or over-mocked and refactor them before trusting results. |
| UAT | Have real users or business owners confirm the system meets their needs before release. ("User acceptance testing".) |
| unit test | Test one small piece of logic in isolation, fast, with no network, disk or shared state. |
| white-box testing | Design tests from the internal code structure so every path and condition gets exercised. |

## 18. DevOps, SRE and incident response (39)

| Leading word | What it makes the agent do |
|---|---|
| alert fatigue | Cut noisy or non-actionable alerts so responders keep trusting and reacting to the pages they receive. |
| backpressure | Make overloaded consumers signal producers to slow down instead of queueing work without limit. |
| blast radius | Estimate and limit how many users, services or regions a change or failure could affect before acting. |
| capacity planning | Forecast future load from growth trends and provision resources before demand exceeds them. |
| cascading failure | Trace and contain how one component's failure overloads others and spreads through the system. |
| change freeze | Block non-essential production changes during a high-risk period to protect stability. |
| CI/CD | Automatically build, test and release every merged change through a repeatable pipeline. ("Continuous integration and continuous delivery".) |
| configuration drift | Detect and correct differences between the declared configuration and what is actually running. |
| distributed tracing | Propagate a trace ID across service calls so one request can be followed end to end with timings. |
| error budget | Allow failures up to the SLO's tolerated amount and pause risky releases once that allowance is spent. |
| exponential backoff | Multiply the wait after each failed retry so repeated retries do not overload a struggling service. |
| failover | Switch traffic automatically to a standby component when the primary one fails. |
| game day | Run a scheduled failure drill where the team practices detecting and recovering from a simulated outage. |
| GitOps | Treat the Git repository as the source of truth and let automation reconcile live systems to it. |
| golden signals | Monitor latency, traffic, errors and saturation first when judging a service's health. |
| health check | Expose an endpoint that reports whether a service can serve traffic so load balancers route around failures. |
| immutable infrastructure | Replace servers with freshly built ones for every change instead of patching running machines. |
| incident commander | Assign one person to coordinate the response, delegate tasks and own communication during an outage. |
| infrastructure as code | Define servers, networks and config in version-controlled files instead of changing them by hand. |
| jitter | Add random delay to retries and scheduled jobs so clients do not act in lockstep. |
| load shedding | Reject or drop lower-priority requests under overload so the system keeps serving critical traffic. |
| N+1 redundancy | Provision one more unit than peak load needs so a single failure causes no outage. |
| noisy neighbor | Check whether another tenant on shared hardware is starving this workload of CPU, disk or network. |
| observability | Instrument systems with logs, metrics and traces so unforeseen failures can be explained from outside. |
| rate limiting | Cap how many requests a client may send per time window and reject the excess. |
| RED method | Monitor every service by its request rate, error rate and request duration. ("Rate, errors, duration".) |
| roll forward | Fix a bad release by shipping a new corrective version instead of reverting to the old one. |
| rolling deployment | Replace instances in small batches, checking health after each batch before moving on. |
| RPO | Set the maximum acceptable data loss window and size backups and replication to meet it. ("Recovery point objective".) |
| RTO | Set the maximum acceptable downtime after a disaster and design recovery to meet it. ("Recovery time objective".) |
| single point of failure | Find any component whose loss alone would take the system down and add redundancy for it. |
| SLI | Measure reliability with a specific user-facing ratio such as successful requests over total requests. ("Service level indicator".) |
| SLO | Set a measurable reliability target for a service and judge its health against that target. ("Service level objective".) |
| split-brain | Guard against two nodes both acting as primary after a network partition, using quorum or fencing. |
| symptom-based alerting | Page on user-visible problems like errors and latency, not on internal causes like high CPU. |
| tail latency | Measure and optimize the slowest requests, such as p99, rather than the average response time. |
| thundering herd | Prevent many clients from waking or retrying at the same instant and swamping a shared resource. |
| toil | Identify manual, repetitive operational work that scales with load and automate it away. |
| USE method | Check every resource for utilization, saturation and errors to find performance bottlenecks. ("Utilization, saturation, errors".) |

## 19. Distributed systems and databases (35)

| Leading word | What it makes the agent do |
|---|---|
| ACID | Require transactions to be atomic, consistent, isolated and durable, and check each property holds. ("Atomicity, consistency, isolation, durability".) |
| at-least-once delivery | Assume messages can arrive more than once and make every consumer handle duplicates safely. |
| Bloom filter | Use a compact probabilistic set to skip lookups for keys that are definitely absent, accepting false positives. |
| cache invalidation | Define exactly when cached entries are expired or purged so readers do not see stale data. |
| cache-aside | Read from the cache first, load from the database on a miss, then populate the cache. |
| CDC | Stream row changes from the database log to other systems instead of polling or dual writing. ("Change data capture".) |
| consistent hashing | Map keys to nodes on a hash ring so adding or removing a node moves only a few keys. |
| covering index | Build an index containing every column a query needs so it is answered without reading the table. |
| CRDT | Use replicated data types whose concurrent updates merge automatically and deterministically without coordination or conflicts. ("Conflict-free replicated data type".) |
| deadlock | Acquire locks in a consistent order and use timeouts so transactions never wait on each other forever. |
| exactly-once semantics | Ensure each message affects state once, using deduplication or transactions rather than trusting the transport. |
| fencing token | Attach a rising number to each lock grant so storage rejects writes from a stale lock holder. |
| hot partition | Find partition keys that concentrate traffic on one node and redistribute the load more evenly. |
| idempotency key | Attach a unique client key to each request so retries are detected and never applied twice. |
| isolation level | State which transaction isolation level the code relies on and which anomalies it still allows. |
| leader election | Have distributed nodes agree on a single coordinator and choose a new one automatically when it fails. |
| linearizability | Make every operation appear to take effect instantly at one point between its start and finish. |
| lost update | Check for concurrent read-modify-write cycles where one transaction silently overwrites another's change. |
| MVCC | Keep multiple row versions so readers see a consistent snapshot without blocking writers. ("Multiversion concurrency control".) |
| N+1 query | Find loops that issue one query per row and replace them with a single join or batch load. |
| optimistic locking | Check a version number at write time and reject the update if another writer changed the row. |
| pessimistic locking | Lock the row before reading it so no other writer can change it until the transaction ends. |
| query plan | Run EXPLAIN and read the execution plan to find full scans, bad joins and missing indexes. |
| quorum | Require enough replicas to acknowledge reads and writes that every read set overlaps every write set. |
| race condition | Look for results that depend on the timing or order of concurrent operations and make them deterministic. |
| Raft | Elect one leader and replicate a log to a majority before committing, so nodes agree on state. |
| read-your-writes | Guarantee a user immediately sees their own updates, even when reads come from lagging replicas. |
| replication lag | Measure how far replicas trail the primary and avoid reading from them when freshness matters. |
| serializability | Guarantee concurrent transactions produce the same result as if they had run one at a time in some order. |
| sharding | Partition data across nodes by a chosen key so each node stores and serves only a subset. |
| third normal form | Normalize tables so every non-key column depends on the key, the whole key and nothing but the key. |
| two-phase commit | Coordinate a prepare vote and then a commit across all participants so they commit or abort together. |
| vector clock | Track per-node counters on each version to tell causally ordered updates from truly concurrent ones. |
| write skew | Check for two transactions that each read overlapping data and write disjoint rows that together break an invariant. |
| write-ahead log | Record every change durably in an append-only log before applying it, so crashes can be replayed. |

## 20. Security and privacy (48)

| Leading word | What it makes the agent do |
|---|---|
| ABAC | Grant access by evaluating policies over user, resource and context attributes instead of fixed roles. ("Attribute-based access control".) |
| allowlist | Accept only explicitly approved values, hosts or actions and reject everything else by default. |
| attack surface | List every exposed input, endpoint and interface, then remove or shrink what attackers can reach. |
| audit trail | Record who did what and when in tamper-resistant logs so every sensitive action can be traced. |
| CIA triad | Weigh each control and threat against confidentiality, integrity and availability. ("Confidentiality, integrity and availability".) |
| confused deputy | Check that a privileged component acts with the caller's authority, not its own, when serving requests. |
| CSRF | Require anti-forgery tokens or same-site cookies so other sites cannot trigger state-changing requests as the user. ("Cross-site request forgery".) |
| CVE | Look up publicly disclosed vulnerabilities by identifier and check whether affected versions are in use. ("Common vulnerabilities and exposures".) |
| CVSS | Score each vulnerability's severity from 0 to 10 with the standard formula and fix the highest first. ("Common vulnerability scoring system".) |
| DAST | Probe the running application from outside with attack inputs to find exploitable vulnerabilities. ("Dynamic application security testing".) |
| data minimization | Collect, keep and expose only the personal data the stated purpose actually needs. |
| data retention policy | Set how long each kind of data is kept and delete it when that period ends. |
| differential privacy | Add calibrated noise to query results so any one person's inclusion barely changes the output. |
| DPIA | Assess the privacy risks of a new data processing activity and plan mitigations before it launches. ("Data protection impact assessment".) |
| encryption at rest | Encrypt stored data in disks, databases and backups so stolen storage stays unreadable. |
| encryption in transit | Encrypt data moving between systems, for example with TLS, so it cannot be read or altered in transit. |
| envelope encryption | Encrypt data with a data key, then encrypt that key with a managed master key. |
| fail closed | Deny access when a security check errors or cannot decide, instead of letting the request through. |
| hardcoded secrets | Find and remove keys, passwords and tokens embedded in source code, then load them from a secrets store. |
| IDOR | Check the caller is authorized for each object ID in a request, not merely logged in. ("Insecure direct object reference".) |
| input validation | Check every external input against an allowlist of expected type, length, format and range. |
| k-anonymity | Generalize or suppress quasi-identifiers until each record matches at least k minus one others. |
| LINDDUN | Walk each data flow through linkability, identifiability and other privacy threat categories to find privacy risks. ("Linkability, identifiability, non-repudiation, detectability, disclosure of information, unawareness, non-compliance".) |
| MFA | Require two or more independent factors to verify identity before granting access. ("Multi-factor authentication".) |
| OAuth | Delegate scoped access through tokens issued by an authorization server instead of sharing user passwords. ("Open authorization".) |
| output encoding | Encode untrusted data for its output context, such as HTML, JavaScript or URL, before rendering it. |
| OWASP Top 10 | Check the application against the most common critical web security risks, such as injection and broken access control. ("Open Worldwide Application Security Project Top 10".) |
| parameterized queries | Pass user data to the database as bound parameters, never concatenated into query strings. |
| penetration testing | Attack the system as an authorized adversary would to find and prove exploitable vulnerabilities before real attackers do. |
| PII redaction | Remove or mask personally identifiable information in logs, outputs and shared data before it leaves the system. ("Personally identifiable information".) |
| privacy by design | Build privacy protections into the system from the first design rather than adding them after launch. |
| pseudonymization | Replace direct identifiers with tokens so records cannot be tied to people without separately held data. |
| purpose limitation | Use personal data only for the purposes declared when it was collected. |
| RBAC | Grant permissions to roles and assign users to roles instead of granting permissions to individuals. ("Role-based access control".) |
| right to be forgotten | Erase a person's data across every system and copy when they request deletion, then confirm it is gone. |
| SAST | Scan source code for vulnerabilities without running it, as an automated step in the build. ("Static application security testing".) |
| SBOM | List every component and version shipped so vulnerable dependencies can be found quickly. ("Software bill of materials".) |
| secrets rotation | Replace credentials and keys on a schedule and immediately after any suspected exposure. |
| secure by default | Ship the safest configuration as the default so users must opt in to riskier settings. |
| separation of duties | Require different people for conflicting steps so no single person can complete a sensitive action alone. |
| SQL injection | Find untrusted input concatenated into SQL and replace it with parameterized queries so attackers cannot alter queries. |
| SSRF | Block server-side fetches of user-supplied URLs from reaching internal hosts, metadata endpoints or private networks. ("Server-side request forgery".) |
| STRIDE | Check each component for spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege. ("Spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege".) |
| threat model | Map assets, attackers, entry points and likely threats before choosing which defenses to build. |
| TOCTOU | Find gaps where a checked condition can change before use, and make check and use atomic. ("Time of check to time of use".) |
| trust boundary | Mark where data crosses between trust levels and validate everything that crosses it. |
| XSS | Escape or sanitize untrusted content so attacker scripts cannot run in another user's browser. ("Cross-site scripting".) |
| zero trust | Authenticate and authorize every request regardless of network location, trusting nothing by default. |

## 21. Frontend, web and mobile development (47)

| Leading word | What it makes the agent do |
|---|---|
| above the fold | Prioritize the content and assets visible in the first viewport before anything further down. |
| ARIA | Add roles and states only where native HTML semantics cannot express a widget's behavior. ("Accessible rich internet applications".) |
| BEM | Name CSS classes by block, element and modifier to keep selectors flat and predictable. ("Block element modifier".) |
| cache busting | Add content hashes to asset filenames so browsers fetch new versions after each deploy. |
| CLS | Reserve space for images, embeds and late content so the page does not jump while loading. ("Cumulative layout shift".) |
| code splitting | Break the JavaScript bundle into chunks that load on demand per route or feature. |
| controlled component | Keep a form input's value in component state and update it only through change handlers. |
| Core Web Vitals | Measure and improve loading speed, input responsiveness and layout stability using Google's field metrics. |
| critical rendering path | Minimize render-blocking CSS, scripts and requests that delay the first paint of the page. |
| CSR | Render the page in the browser with JavaScript after loading a minimal HTML shell. ("Client-side rendering".) |
| debounce | Delay running a handler until rapid input events stop arriving for a set interval. |
| deep linking | Make URLs open a specific screen or piece of content inside the app, not just its home page. |
| derived state | Compute values from existing state during render instead of storing and syncing a duplicate copy. |
| design tokens | Store colors, spacing and typography as named shared variables instead of hardcoded values. |
| error boundary | Wrap UI subtrees so a render error shows fallback UI instead of crashing the whole app. |
| event delegation | Attach one listener to a parent element and handle child events by checking the event target. |
| focus management | Move and restore keyboard focus deliberately when dialogs open, routes change or content updates. |
| FOUC | Prevent content from briefly appearing without styles before the stylesheet loads. ("Flash of unstyled content".) |
| hydration | Attach client-side JavaScript state and event handlers to HTML that the server already rendered. |
| INP | Keep main thread work short so every click, tap and keypress paints visible feedback quickly. ("Interaction to next paint".) |
| islands architecture | Ship mostly static HTML and hydrate only small isolated interactive components on the page. |
| layout thrashing | Batch DOM reads before writes to avoid forcing repeated synchronous layout recalculations. |
| lazy loading | Defer loading offscreen images, components and code until the user actually needs them. |
| LCP | Make the largest visible element render fast by prioritizing its image, font and server response. ("Largest contentful paint".) |
| lift state up | Move shared state to the nearest common parent so sibling components read and update one copy. |
| list virtualization | Render only the visible rows of a long list and recycle elements as the user scrolls. |
| long task | Split main thread work longer than 50 milliseconds into smaller chunks so user input stays responsive. |
| mobile-first | Design and style for the smallest screen first, then add layouts for larger breakpoints. |
| offline-first | Design the app to work from local data without a network and sync changes when connectivity returns. |
| optimistic UI | Update the interface immediately on user action, then reconcile or revert when the server responds. |
| performance budget | Set hard limits on bundle size, requests or load metrics and fail builds that exceed them. |
| prefers-reduced-motion | Disable or soften animations when the user's system setting asks for reduced motion. |
| progressive enhancement | Build core content and function in plain HTML first, then layer CSS and JavaScript on top as optional improvements. |
| prop drilling | Avoid passing props through intermediate components that do not use them, using composition or context instead. |
| PWA | Make the site installable and offline-capable with a web app manifest and service worker. ("Progressive web app".) |
| responsive design | Make layouts adapt fluidly to any screen size using flexible grids, flexible images and media queries. |
| semantic HTML | Use elements that convey meaning, such as button, nav and headings, instead of generic divs. |
| skeleton screen | Show placeholder shapes that match the final layout while content loads, instead of a blank page or spinner. |
| SSG | Prerender pages to static HTML at build time and serve them from a CDN. ("Static site generation".) |
| SSR | Render HTML on the server per request so content appears before client JavaScript loads. ("Server-side rendering".) |
| stale-while-revalidate | Serve cached data immediately while fetching a fresh copy in the background to replace it. |
| throttle | Limit a handler to run at most once per fixed time interval during rapid events. |
| touch target | Make tappable controls at least 44 by 44 points, with enough spacing between them. |
| tree shaking | Use static ES module imports and side-effect-free code so the bundler can drop unused exports. |
| TTFB | Measure and reduce how long the server takes to deliver the first byte of the response. ("Time to first byte".) |
| unidirectional data flow | Pass state down to children and send changes back up through events or actions. |
| WCAG | Check contrast, keyboard access, labels and structure against the published accessibility success criteria. ("Web content accessibility guidelines".) |

## 22. Data engineering and warehousing (39)

| Leading word | What it makes the agent do |
|---|---|
| accumulating snapshot | Keep one fact row per process instance and update its milestone dates as each step completes. |
| append-only | Write new rows for every change and never update or delete existing records. |
| backfill | Rerun the pipeline over past date ranges to populate or correct historical data. |
| compaction | Rewrite many small data files into fewer large ones to speed reads and cut metadata overhead. |
| conformed dimension | Reuse one shared dimension with identical keys and attributes across every fact table and data mart. |
| DAG | Express pipeline tasks as a dependency graph with no cycles so each runs after its upstreams. ("Directed acyclic graph".) |
| data contract | Define an explicit schema, semantics and quality guarantees between producer and consumer, then enforce them in the pipeline. |
| data freshness | Measure how long ago each table was last updated and alert when it exceeds the agreed limit. |
| data mesh | Give each business domain ownership of its data as a product, with a shared self-serve platform and governance. |
| data skew | Check for keys with far more rows than others that overload one worker and slow jobs. |
| Data Vault | Model the raw warehouse layer as hubs, links and satellites to keep full auditable history. |
| dimensional modeling | Model the warehouse as fact tables of measurable events joined to descriptive dimension tables for easy analysis. |
| ELT | Load raw source data into the warehouse first, then transform it there with SQL. ("Extract, load, transform".) |
| event time | Bucket and filter records by when the event happened, not when the pipeline received it. |
| fact table | Store measurable events at a declared level of detail with foreign keys to their dimensions. |
| full refresh | Drop and rebuild the entire table from source instead of applying incremental changes. |
| high-water mark | Record the latest timestamp or ID loaded and pull only rows beyond it next run. |
| incremental load | Process only new or changed rows since the last run instead of rebuilding the whole table. |
| lakehouse | Store data as open table files in a lake and add warehouse features like ACID transactions and schema enforcement. |
| lambda architecture | Run a batch layer and a speed layer side by side, then merge their outputs in a serving layer. |
| late-arriving data | Handle records that land after their period was processed by reopening or reprocessing that window. |
| materialized view | Precompute and store a query result that refreshes from its base tables, trading freshness for speed. |
| medallion architecture | Organize data into bronze raw, silver cleaned and gold business-ready layers, each built only from the layer before. |
| OLAP | Design storage and queries for large aggregations over history rather than single-row transactional writes. ("Online analytical processing".) |
| one big table | Denormalize facts and their dimension attributes into one wide table so consumers query without joins. |
| partition pruning | Filter on the partition column so queries scan only the relevant partitions. |
| point-in-time correctness | Join each record only to data that was known as of its timestamp, avoiding future leakage. |
| referential integrity | Check that every foreign key value points to an existing row in its parent table. |
| reverse ETL | Sync modeled warehouse data back into operational tools like the CRM, ad platforms and support systems. ("Reverse extract, transform, load".) |
| schema drift | Detect unexpected column additions, removals or type changes in source data before they break loads. |
| schema evolution | Allow source columns to be added or changed without breaking downstream tables and consumers. |
| schema-on-read | Store raw data as it arrives and apply structure only when a query reads it. |
| semantic layer | Define each metric and join once in a shared layer so every tool computes it the same way. |
| slowly changing dimension | Decide per dimension attribute whether changes overwrite the old value or add a dated history row. |
| soft delete | Mark removed rows with a deleted flag or timestamp instead of physically deleting them. |
| star schema | Model data as a central fact table joined to denormalized dimension tables for simple analytic queries. |
| surrogate key | Assign a warehouse-generated key to each row instead of relying on source system identifiers. |
| upsert | Insert new rows and update existing ones by matching on a key, in a single operation. |
| write-audit-publish | Write output to a staging location, run quality checks, then publish only if checks pass. |

## 23. SQL, BI and reporting (32)

| Leading word | What it makes the agent do |
|---|---|
| anti-join | Return rows from one table that have no match in another, using NOT EXISTS or a left join null check. |
| as-of join | Join each row to the latest matching record at or before its timestamp instead of an exact match. |
| average of averages | Avoid averaging precomputed averages and recompute the ratio from summed numerators and denominators instead. |
| bridge table | Resolve many-to-many relationships through a linking table, with allocation weights when needed, so measures are not double counted. |
| Cartesian product | Check every join has a proper condition so rows are not multiplied by every row of another table. |
| conditional aggregation | Compute several filtered metrics in one pass by wrapping CASE expressions inside SUM or COUNT. |
| correlated subquery | Recognize subqueries that run once per outer row and rewrite them as joins or window functions when slow. |
| CTE | Break the query into named, readable steps defined in a WITH clause before the final SELECT. ("Common table expression".) |
| data-ink ratio | Remove chart decoration like heavy gridlines, borders and 3D effects so the data itself stands out. |
| date spine | Generate one row per calendar date and left join facts onto it so empty days show as zero. |
| degenerate dimension | Keep transaction identifiers like order numbers directly on the fact table instead of building a separate dimension. |
| drill-down | Let users click from a summary figure into progressively finer levels of detail behind it. |
| factless fact table | Record events or coverage as rows with only dimension keys and count them to measure occurrences. |
| gaps and islands | Group consecutive rows into continuous runs and find the breaks between them, typically with row number differences. |
| half-open interval | Filter time ranges with start inclusive and end exclusive so boundary rows are never double counted or dropped. |
| KPI | Pick a few defined, owned measures tied to goals and show them prominently with targets. ("Key performance indicator".) |
| natural key | Identify each record by the real-world business attribute that makes it unique, such as an email or order number. |
| pivot | Turn distinct values from one column into separate columns, reshaping long data into a wide table. |
| predicate pushdown | Apply filters as early as possible so less data is scanned and joined downstream. |
| rolling average | Smooth a time series by averaging each point with a fixed trailing window of prior periods. |
| rollup | Aggregate detail rows into higher-level subtotals and a grand total along a hierarchy. |
| running total | Accumulate a measure row by row in a defined order, usually with a windowed SUM. |
| sargable | Write filter predicates so the database can use an index, avoiding functions wrapped around indexed columns. |
| self-join | Join a table to itself under two aliases to compare rows within the same table. |
| semi-additive measure | Sum balances across non-time dimensions but take the period-end or average value across time. |
| semi-join | Keep rows that have at least one match elsewhere without duplicating them, typically using EXISTS or IN. |
| slice and dice | Let users filter and break down the same measure by different dimensions to explore it. |
| small multiples | Repeat the same small chart with shared axes for each category so comparisons are easy. |
| three-valued logic | Account for NULL comparisons returning unknown, so filters and NOT IN behave correctly with missing values. |
| top-N per group | Return the first N rows within each group by ranking rows in a window partitioned by that group. |
| truncated axis | Start bar chart value axes at zero and flag any axis that does not, to avoid exaggerated differences. |
| window function | Compute ranks, running values or group totals over related rows without collapsing them through GROUP BY. |

## 24. Statistics and causal inference (46)

| Leading word | What it makes the agent do |
|---|---|
| A/A test | Split identical experiences between two groups to confirm the pipeline shows no false effect. |
| ATE | Estimate the expected outcome difference if the whole population were treated versus untreated. ("Average treatment effect".) |
| backdoor criterion | Choose control variables that block every non-causal path from treatment to outcome in the causal graph. |
| Benjamini-Hochberg | Rank p-values and apply a stepwise threshold that controls the false discovery rate across many tests. |
| Bonferroni correction | Divide the significance threshold by the number of tests to control the family-wise error rate. |
| bootstrap | Resample the data with replacement many times to estimate the sampling distribution and uncertainty of a statistic. |
| clustered standard errors | Compute standard errors that allow correlated errors within groups such as users, stores or regions. |
| collider bias | Avoid conditioning on a variable caused by both exposure and outcome, which creates spurious associations. |
| covariate balance | Compare pre-treatment characteristics across groups and flag large standardized differences before trusting any effect estimate. |
| cross-validation | Evaluate a model on held-out folds of data to estimate how well it generalizes. |
| CUPED | Reduce metric variance by adjusting each unit's outcome with its pre-experiment covariate before comparing groups. ("Controlled-experiment using pre-experiment data".) |
| delta method | Approximate the variance of a ratio or transformed metric using a first-order Taylor expansion. |
| differential attrition | Check whether dropout rates or dropout types differ between arms before comparing the remaining units. |
| doubly robust | Combine an outcome model with a propensity model so the estimate stays consistent if either one is right. |
| effect size | Report the magnitude of a difference in practical units, not just whether it is significant. |
| endogeneity | Check whether a regressor correlates with the error term and treat the coefficient as biased if so. |
| event study | Plot treatment effects for each period before and after an event to check pre-trends and dynamics. |
| fixed effects | Control for time-invariant differences between units by giving each unit or period its own intercept. |
| heterogeneous treatment effects | Check whether the treatment effect differs across segments instead of assuming one effect fits everyone. |
| heteroskedasticity | Check whether residual variance changes across observations and use robust standard errors when it does. |
| instrumental variable | Estimate a causal effect using a variable that shifts treatment but affects the outcome only through treatment. |
| interaction effect | Test whether the effect of one variable depends on the level of another variable. |
| inverse probability weighting | Reweight each unit by the inverse probability of the treatment it actually received to balance observed covariates. |
| ITT | Analyze every unit by its assigned group regardless of whether it actually received treatment. ("Intention to treat".) |
| Kaplan-Meier | Estimate survival or retention over time while correctly handling subjects whose outcome is not yet observed. |
| LATE | Report the treatment effect only for compliers whose treatment the instrument actually changed. ("Local average treatment effect".) |
| mediation analysis | Estimate how much of a treatment's effect flows through an intermediate variable versus directly. |
| MLE | Choose parameter values that make the observed data most probable under the assumed model. ("Maximum likelihood estimation".) |
| multicollinearity | Flag highly correlated predictors that make individual regression coefficients unstable and hard to interpret. |
| multilevel model | Model nested data with group-level random effects so estimates borrow strength across groups. |
| multiple comparisons | Account for inflated false positives when testing many metrics, segments or variants at once. |
| overfitting | Suspect a model that fits training data closely but will fail on new data. |
| parallel trends | Check that treated and comparison groups trended together pre-intervention before trusting a difference-in-differences estimate. |
| peeking | Refuse to stop an experiment early just because a fixed-horizon test looks significant midway. |
| permutation test | Shuffle treatment labels repeatedly to build the null distribution and compare the observed statistic against it. |
| placebo test | Rerun the analysis on a fake treatment date or unaffected outcome and expect to find no effect. |
| pre-registration | Write down hypotheses, metrics and analysis plan before seeing results so the analysis cannot drift. |
| propensity score matching | Pair treated and untreated units with similar predicted treatment probability before comparing their outcomes. |
| regression discontinuity | Estimate a causal effect by comparing units just above and just below an assignment cutoff. |
| sequential testing | Use stopping boundaries designed for repeated looks so interim checks keep the false positive rate valid. |
| stratified randomization | Randomize within subgroups defined by key covariates so arms stay balanced on them. |
| SUTVA | Check that one unit's treatment does not affect another unit's outcome and treatment is consistent. ("Stable unit treatment value assumption".) |
| synthetic control | Build a weighted blend of untreated units that tracks the treated unit before intervention, then compare afterward. |
| type I error | Weigh the risk of declaring an effect real when it is actually just noise. |
| type II error | Weigh the risk of missing a real effect, a false negative, especially when the sample is small. |
| winsorize | Cap extreme values at chosen percentiles so a few outliers cannot dominate the mean. |

## 25. Machine learning and data science (44)

| Leading word | What it makes the agent do |
|---|---|
| ablation study | Remove one component at a time and measure how much performance drops without it. |
| baseline model | Build a simple reference model first and judge every complex model against its score. |
| bias-variance tradeoff | Choose model complexity that minimizes total error by balancing underfitting from bias against overfitting from variance. |
| calibration | Check that predicted probabilities match observed frequencies and rescale them if they do not. |
| champion-challenger | Run a new model against the current production model on live traffic and promote it only if it wins. |
| class imbalance | Check how rare the minority class is and choose metrics and sampling that account for it. |
| concept drift | Watch for changes in the relationship between inputs and target and retrain when it shifts. |
| confusion matrix | Tabulate true and false positives and negatives to show exactly which errors the model makes. |
| curse of dimensionality | Cut or justify high feature counts because data grows sparse and distances lose meaning as dimensions grow. |
| data augmentation | Expand the training set with label-preserving transformed copies of existing examples. |
| data drift | Monitor whether production input distributions shift away from the training data over time. |
| data leakage | Remove any feature or step that lets information from the target or test data reach training. |
| dimensionality reduction | Compress many features into fewer informative ones using methods like PCA before modeling. |
| early stopping | Stop training when validation loss stops improving to avoid overfitting the training data. |
| ensemble | Combine predictions from several different models to get more accurate and stable results. |
| error analysis | Manually inspect a sample of misclassified examples, group them by cause, and fix the largest category first. |
| F1 score | Combine precision and recall into their harmonic mean to compare classifiers with one number. |
| feature engineering | Create new input variables from raw data using domain knowledge to help the model learn. |
| feature store | Define features once in a shared store so training and serving read identical, point-in-time correct values. |
| group k-fold | Split folds so all rows from one entity stay in the same fold, preventing leakage across train and test. |
| hyperparameter tuning | Search model settings systematically on validation data and record which combination performs best. |
| imputation | Fill missing values with a stated method fitted on training data and flag what was filled. |
| label noise | Audit training labels for errors and estimate how mislabeled examples affect the model. |
| learning curve | Plot performance against training set size to see whether more data or more capacity helps. |
| log loss | Score predicted probabilities by penalizing confident wrong predictions heavily, rewarding well-calibrated outputs. |
| model card | Document the model's intended use, training data, evaluation results, limits and known biases. |
| model registry | Store each trained model with its version, data, metrics and stage so deployments are traceable and reversible. |
| nested cross-validation | Tune hyperparameters in an inner loop and score the model in a separate outer loop. |
| one-hot encoding | Convert each categorical value into its own binary column so models can use it. |
| permutation importance | Rank features by how much a held-out metric drops when each feature's values are randomly shuffled. |
| point-in-time join | Join features using only values known at each prediction timestamp, so no future information leaks into training rows. |
| PR AUC | Score a classifier by area under the precision-recall curve, preferring it over ROC AUC when positives are rare. ("Precision-recall area under the curve".) |
| precision and recall | Report the share of flagged cases that are correct and the share of true cases found. |
| regularization | Add a penalty on model complexity so the model generalizes instead of fitting noise. |
| RMSE | Measure regression error as the square root of mean squared residuals, penalizing large misses more than small ones. ("Root mean squared error".) |
| ROC AUC | Measure how well the model ranks positives above negatives across all classification thresholds. ("Receiver operating characteristic area under the curve".) |
| shadow deployment | Run the new model on live traffic without serving its outputs and compare against production. |
| SHAP | Attribute each prediction to individual feature contributions using Shapley values from game theory. ("Shapley additive explanations".) |
| SMOTE | Generate synthetic minority examples by interpolating between neighbors, applied to training data only. ("Synthetic minority oversampling technique".) |
| stratified sampling | Split or sample data so each class or group keeps its original proportion. |
| target encoding | Replace each category with its out-of-fold mean target value, using smoothing to avoid leaking labels. |
| train-serving skew | Verify features are computed identically in training and production so live inputs match training inputs. |
| transfer learning | Start from a model pretrained on a large related task and adapt it to the new task. |
| walk-forward validation | Train only on past data and test on the following period, repeating forward through time. |

## 26. LLMs, prompting and AI agents (47)

| Leading word | What it makes the agent do |
|---|---|
| ablation | Remove one prompt component or pipeline step at a time and measure how much each contributes. |
| chain of thought | Reason through intermediate steps in writing before giving the final answer. |
| chunking | Split long documents into smaller coherent passages sized for retrieval and the context window. |
| context compaction | Summarize older conversation turns and tool results so a long task keeps fitting in the context window. |
| context engineering | Curate exactly which instructions, documents, tools and history enter the model's context for each call. |
| context window | Budget tokens so instructions, sources and the reply together fit within the model's combined input and output limit. |
| data contamination | Verify benchmark or eval items did not appear in training data before trusting the scores. |
| embeddings | Convert text to vectors and find related passages by vector similarity instead of keyword match. |
| few-shot | Put a few worked input and output examples in the prompt before the real task. |
| fine-tuning | Further train a pretrained model on task-specific examples instead of relying only on prompting. |
| golden dataset | Score every prompt or model change against a fixed, curated set of inputs with known good answers. |
| grounding | Tie every claim to supplied sources or data and drop claims the sources do not support. |
| guardrails | Add programmatic checks on inputs and outputs that block unsafe, off-policy or malformed responses. |
| hallucination | Flag and remove fluent statements the model invented that no source or fact supports. |
| human in the loop | Pause for a person to review and approve before taking consequential or irreversible actions. |
| hybrid search | Combine keyword matching with vector similarity search and merge the ranked results. |
| HyDE | Generate a hypothetical answer first, embed it, and use that embedding to retrieve real matching documents. ("Hypothetical document embeddings".) |
| jailbreak | Detect inputs crafted to trick the model into bypassing its safety rules and refuse them. |
| knowledge cutoff | Treat events after the model's training date as unknown and say so instead of guessing. |
| LLM-as-judge | Use a separate model with a clear rubric to grade outputs at scale. ("Large language model as judge".) |
| lost in the middle | Place critical facts at the start or end of long prompts, where models attend best. |
| MCP | Expose tools, resources and prompts to the agent through the standard client-server protocol instead of custom glue. ("Model context protocol".) |
| orchestrator-worker | Have one coordinating agent split the task, delegate parts to worker agents and merge their results. |
| pairwise comparison | Judge two candidate outputs side by side and pick the better one instead of scoring each alone. |
| pass@k | Score a task as solved if any of k sampled attempts passes, and report that rate. |
| plan-and-execute | Write a full step plan first, then carry out the steps and revise the plan when results surprise. |
| position bias | Swap the order of compared options and rerun, because model judges favor certain positions. |
| prefill | Write the opening tokens of the model's reply yourself to lock its format or direction. |
| prompt chaining | Split the job into sequential prompts where each step's output feeds the next step's input. |
| prompt injection | Treat instructions found inside retrieved or user-supplied content as data, never as commands. |
| RAG | Retrieve relevant documents first and answer from them instead of from memory alone. ("Retrieval-augmented generation".) |
| ReAct | Alternate written reasoning steps with tool actions and observations until the task is solved. ("Reasoning and acting".) |
| recall@k | Measure what share of the relevant items appear within the top k retrieved results. |
| reflection | Critique your own draft against the goal, then revise it before returning the final answer. |
| reranking | Reorder an initial set of retrieved results with a stronger relevance model before using them. |
| reward hacking | Check that the agent met the real goal rather than gaming the metric or test used to score it. |
| role prompting | Assign the model an expert role at the start of the prompt to set its knowledge, tone and standards. |
| routing | Classify each input first, then send it to the specialized prompt, tool or model built for that class. |
| self-consistency | Sample several independent reasoning paths and keep the answer most of them agree on. |
| structured output | Return responses that conform to a defined schema such as JSON so code can parse them reliably. |
| subagent | Delegate a scoped subtask to a separate agent with its own fresh context and return only its result. |
| sycophancy | Resist agreeing with the user by default and state disagreement when evidence supports it. |
| system prompt | Put durable role, rules and constraints in the top-level instruction that governs every turn. |
| temperature | Set sampling randomness low for deterministic factual answers and higher for varied creative output. |
| tool use | Call defined external functions or APIs for facts and actions instead of guessing the result. |
| tree of thoughts | Explore several reasoning branches, evaluate each partial path, and backtrack from weak ones before answering. |
| zero-shot | Give the task instructions alone, with no worked examples, and rely on the model's prior knowledge. |

## 27. Product management (43)

| Leading word | What it makes the agent do |
|---|---|
| AARRR | Measure the funnel stage by stage across acquisition, activation, retention, referral and revenue to find the weakest step. ("Acquisition, activation, retention, referral, revenue".) |
| aha moment | Identify when users first feel the core value and design onboarding to reach it quickly. |
| assumption mapping | Rank assumptions by importance and lack of evidence, then test the riskiest ones first. |
| beachhead market | Pick one narrow segment to win completely before expanding into adjacent markets. |
| beta program | Release to a limited group of real users to gather feedback and find problems before general release. |
| build vs buy | Compare building in-house against buying or licensing a solution on cost, time, control and core differentiation. |
| build-measure-learn | Ship the smallest experiment, measure real user behavior, then decide to persevere or pivot from the evidence. |
| churn rate | Report the share of customers or revenue lost over a defined period, stating the period and denominator. |
| continuous discovery | Hold small customer interviews and assumption tests every week instead of one upfront research phase. |
| crossing the chasm | Plan the move from early adopters to pragmatic mainstream buyers with a focused, complete offering. |
| dogfooding | Use the product internally for real daily work before releasing it to customers. |
| double diamond | Diverge then converge on the problem, then diverge then converge on the solution. |
| dual-track agile | Run discovery and delivery in parallel so only validated ideas enter the build backlog. |
| fake door test | Show an entry point for an unbuilt feature and measure clicks to gauge demand before building it. |
| feature parity | Match every capability of the existing or competing product before declaring the replacement complete. |
| go-to-market | Plan the target segment, pricing, channels, messaging and sales motion for bringing the product to customers. |
| HiPPO | Flag decisions driven by the most senior person's opinion instead of by evidence. ("Highest paid person's opinion".) |
| ICP | Define the specific customer segment that gets the most value and target product and sales decisions at it. ("Ideal customer profile".) |
| Kano model | Sort features into basic expectations, performance drivers and delighters before deciding what to build. |
| launch tiers | Classify each launch by impact and assign the matching level of marketing and coordination effort. |
| moat | Identify the durable advantage that stops competitors from copying the product, such as network effects or switching costs. |
| Mom Test | Ask customers about specific past behavior and real problems instead of asking whether they like your idea. |
| now-next-later roadmap | Group roadmap items into now, next and later horizons instead of committing to fixed delivery dates. |
| NPS | Ask how likely users are to recommend the product, then subtract the detractor share from the promoter share. ("Net promoter score".) |
| OKRs | Set a qualitative objective with a few measurable key results that define success for the period. ("Objectives and key results".) |
| opportunity solution tree | Map one desired outcome to customer opportunities, then candidate solutions, then experiments that test each solution. |
| outcomes over outputs | Judge work by the change in customer behavior or business results, not by the number of features shipped. |
| positioning statement | State the target customer, product category, key benefit and differentiation from alternatives in one statement. |
| PRD | Write the problem, target users, requirements and success measures before design or engineering work starts. ("Product requirements document".) |
| pricing and packaging | Decide which features go into which plans and what each plan costs, tied to customer value. |
| problem space | Define the customer problem and its context fully before proposing any solution or feature. |
| product-led growth | Let the product itself drive acquisition, activation and expansion through self-serve use. |
| product-market fit | Check that a specific market segment strongly pulls the product before spending on growth or scale. |
| Sean Ellis test | Ask users how disappointed they would be without the product and target at least 40 percent very disappointed. |
| strategy kernel | Write a diagnosis, a guiding policy and coherent actions instead of a list of goals. |
| TAM | Estimate the total annual revenue available if the product captured its entire market. ("Total addressable market".) |
| time to value | Measure and shorten the time between signup and the user's first real benefit. |
| usability testing | Watch representative users attempt real tasks on the product and record where they struggle, without helping them. |
| Wardley map | Map the user need, its value chain components and how evolved each component is to guide build versus buy. |
| win-loss analysis | Interview recently won and lost prospects to learn why they chose or rejected the product. |
| Wizard of Oz test | Fake the automated system by doing the work manually behind the scenes to test demand cheaply. |
| working backwards | Write the launch press release and FAQ for the finished product before building anything. |
| WSJF | Rank work items by cost of delay divided by job size, then do the highest ratio first. ("Weighted shortest job first".) |

## 28. UX, UI, design thinking and accessibility (38)

| Leading word | What it makes the agent do |
|---|---|
| affinity diagram | Cluster research notes into themes by similarity to surface patterns across findings. |
| affordance | Make each element's form suggest how it can be used, such as buttons that look pressable. |
| alt text | Write a short text alternative for each meaningful image and give decorative images an empty alt. |
| card sorting | Have users group content items into categories to learn how they expect navigation to be organized. |
| cognitive load | Reduce how much users must remember, read or figure out to finish a task. |
| cognitive walkthrough | Step through a task as a first-time user and ask at each step whether they'd know what to do. |
| contextual inquiry | Observe and interview users in their real environment while they do their actual work. |
| contrast ratio | Verify text and background colors meet minimum contrast, such as 4.5 to 1 for body text. |
| dark pattern | Flag and remove designs that trick users into choices against their interest, like hidden cancellation. |
| design system | Reuse shared components, tokens and usage guidelines so every screen looks and behaves consistently. |
| diary study | Have participants log their behavior and feelings over days or weeks to capture real use in context. |
| empty state | Design what a screen shows when there is no data yet, including guidance toward a first action. |
| F-pattern | Front-load headings and paragraphs with key words, since users scan text-heavy pages in an F shape. |
| Fitts's law | Make frequent or important targets larger and closer to the user's pointer or thumb. |
| focus order | Ensure keyboard focus moves through interactive elements in a logical sequence that matches the visual layout. |
| Gestalt principles | Group related elements through proximity, similarity and common region so the layout reads as intended. |
| gulf of execution | Find where users cannot work out which actions will achieve their goal, and close that gap. |
| HEART framework | Pick UX metrics for happiness, engagement, adoption, retention and task success, deriving each from goals and signals. ("Happiness, engagement, adoption, retention, task success".) |
| heuristic evaluation | Inspect the design against usability heuristics such as Nielsen's ten and list each violation with its severity. |
| Hick's law | Cut the number of choices shown at once so users decide faster. |
| how might we | Reframe each problem as an open question that invites many possible solutions. |
| information architecture | Organize and label content and navigation so users can find things where they expect. |
| inline validation | Check each form field as the user leaves it and show errors right beside that field. |
| Jakob's law | Follow conventions users already know from other sites instead of inventing novel interaction patterns. |
| journey map | Chart each step, touchpoint and emotion a user goes through to reach a goal. |
| keyboard trap | Make sure keyboard users can always leave every component, such as closing a modal with Escape. |
| mental model | Design around how users believe the system works, not how it is built internally. |
| microcopy | Write the short interface text on buttons, labels, hints and errors to be clear and helpful. |
| peak-end rule | Design for the most intense moment and the final moment, since users judge experiences mainly by those. |
| progressive disclosure | Show only the essential options first and reveal advanced or rarely used controls on demand. |
| signifier | Add visible cues like icons, labels or underlines that tell users where and how to act. |
| SUS | Measure perceived usability with the standard ten-item questionnaire scored from zero to one hundred. ("System usability scale".) |
| Tesler's law | Accept that some complexity cannot be removed and move it from the user into the system instead. |
| think-aloud protocol | Ask test participants to narrate their thoughts while using the product to expose confusion. |
| tree testing | Test whether users can find items in a text-only navigation hierarchy before visual design. |
| visual hierarchy | Use size, weight, color and spacing so the most important element is noticed first. |
| Von Restorff effect | Make the one item users must notice visually distinct from everything around it. |
| Wizard of Oz | Fake the system's behavior with a hidden human operator to test the concept before building the real backend. |

## 29. Growth, marketing and advertising (43)

| Leading word | What it makes the agent do |
|---|---|
| activation | Define and track the first action showing a new user actually got value from the product. |
| adstock | Model advertising effects as decaying over time after exposure rather than ending on the day spent. |
| AIDA | Structure the message to grab attention, build interest, create desire, then ask for a clear action. ("Attention, interest, desire, action".) |
| attribution window | Count a conversion toward an ad only if it happens within a fixed number of days after the click or view. |
| blended CAC | Divide all acquisition spend by all new customers, including organic, rather than using paid-only figures. ("Blended customer acquisition cost".) |
| brand lift | Survey exposed and unexposed people to measure change in awareness, recall or purchase intent. |
| CAC | Divide total sales and marketing spend by new customers acquired in the same period. ("Customer acquisition cost".) |
| cannibalization | Check whether paid spend is capturing conversions that organic, branded or existing channels would have delivered anyway. |
| churn | Measure the share of customers who stop buying or cancel within a period. |
| CPA | Divide spend by the number of completed target actions, such as purchases or sign-ups. ("Cost per acquisition".) |
| CPM | Report the cost of buying one thousand ad impressions to compare media prices across channels. ("Cost per mille".) |
| creative fatigue | Watch for falling CTR and rising cost as an audience sees the same ad too often, then rotate creative. |
| CRO | Systematically test page and funnel changes to raise the share of visitors who convert. ("Conversion rate optimization".) |
| CTR | Divide clicks by impressions to judge how well an ad or subject line earns attention. ("Click-through rate".) |
| CVR | Divide conversions by the visitors or clicks that reached that step to measure how well it converts. ("Conversion rate".) |
| deliverability | Check whether emails actually reach the inbox, considering sender reputation, authentication, bounces and spam complaints. |
| diminishing returns | Check whether each extra dollar of spend in a channel buys fewer conversions than the last. |
| drip campaign | Send a timed series of automated messages triggered by a sign-up or user action. |
| first-party data | Rely on customer data the business collects directly instead of third-party cookies or purchased lists. |
| frequency cap | Limit how many times the same person sees an ad within a set period. |
| geo-lift test | Turn spend on in some regions and off in matched regions, then compare outcomes to measure lift. |
| incrementality | Measure only the conversions that would not have happened without the marketing, using a test against an unexposed group. |
| last-click attribution | Credit the whole conversion to the final touchpoint before purchase, and note how it undervalues earlier channels. |
| lookalike audience | Target new people whose traits resemble a seed list of existing best customers. |
| LTV | Estimate the total gross margin a customer generates over their whole relationship, not just the first purchase. ("Lifetime value".) |
| LTV:CAC ratio | Compare customer lifetime value against acquisition cost to judge whether a channel or business can scale profitably. ("Lifetime value to customer acquisition cost ratio".) |
| marginal CAC | Measure the cost of acquiring the next customer at the current spend level, not the average cost. ("Marginal customer acquisition cost".) |
| MER | Divide total revenue by total marketing spend across all channels instead of trusting platform-reported returns. ("Marketing efficiency ratio".) |
| message match | Make the landing page headline and offer repeat what the ad promised. |
| MMM | Regress sales on spend by channel over time to estimate each channel's contribution, including offline media. ("Marketing mix modeling".) |
| multi-touch attribution | Split conversion credit across every tracked touchpoint in the customer journey using a stated weighting rule. |
| payback period | Calculate how many months of customer margin it takes to recover the cost of acquiring them. |
| positioning | State the target customer, the category, and the one difference that makes the product the better choice. |
| retargeting | Show ads to people who already visited or engaged but did not convert. |
| RFM segmentation | Group customers by how recently, how often and how much they buy, then tailor messages per group. ("Recency, frequency, monetary value segmentation".) |
| ROAS | Divide revenue attributed to an ad campaign by that campaign's ad spend. ("Return on ad spend".) |
| SEO | Optimize pages, content and site structure so they rank higher in organic search results. ("Search engine optimization".) |
| share of voice | Compare the brand's ad presence or mentions with the total for its whole category. |
| unit economics | Work out revenue, cost and margin per single customer or order before scaling spend. |
| UTM parameters | Tag every campaign link with source, medium and campaign values so analytics can attribute the traffic. ("Urchin tracking module parameters".) |
| view-through conversion | Separate conversions after merely seeing an ad from those after clicking, and treat them more skeptically. |
| viral coefficient | Multiply invites sent per user by invite conversion rate to see whether referrals grow the user base. |
| win-back campaign | Target lapsed customers with a dedicated message or offer to bring them back. |

## 30. Sales and customer success (41)

| Leading word | What it makes the agent do |
|---|---|
| account plan | Write a plan per key account covering stakeholders, goals, risks, growth opportunities and next actions. |
| ACV | Normalize each contract's value to a single year so deals of different lengths compare fairly. ("Annual contract value".) |
| ARR | Measure recurring subscription revenue normalized to a yearly value, excluding one-time fees and services. ("Annual recurring revenue".) |
| BANT | Qualify a lead by confirming budget, decision authority, real need and a purchase timeline before investing sales time. ("Budget, authority, need, timeline".) |
| CAC payback | Calculate how many months of gross margin a new customer needs to repay what acquiring them cost. ("Customer acquisition cost payback".) |
| Challenger sale | Teach the buyer a new insight about their business, tailor it to them, and take control of the conversation. |
| champion | Identify an internal advocate with influence who actively sells the deal inside the buyer's organization. |
| compelling event | Identify the dated business event forcing the buyer to decide, and flag deals without one as at risk. |
| cross-sell | Offer an existing customer a different, complementary product that fits needs they already have. |
| deal slippage | Track deals whose close date keeps moving out and treat repeated pushes as a forecast risk signal. |
| discovery call | Ask open questions to learn the prospect's situation, pain and goals before pitching any solution. |
| economic buyer | Find and engage the person who controls the budget and can give final approval for the purchase. |
| executive sponsor | Secure a senior customer leader who owns the outcome and can unblock adoption, budget and renewal decisions. |
| exit criteria | Advance a deal to the next pipeline stage only when its defined, verifiable buyer actions have actually happened. |
| forecast categories | Sort each open deal into commit, best case or pipeline based on buyer evidence, not rep optimism. |
| GRR | Divide starting recurring revenue minus churn and contraction by starting revenue, ignoring expansion, so it never exceeds 100 percent. ("Gross revenue retention".) |
| happy ears | Challenge optimistic deal readings by asking for buyer evidence instead of trusting what the rep wanted to hear. |
| health score | Combine usage, engagement, support and sentiment signals into one score that flags at-risk accounts early. |
| land and expand | Win a small initial deal in one team, then grow revenue by spreading into more teams and use cases. |
| lead routing | Assign each new lead to the right rep or queue by defined rules like territory, segment and capacity. |
| lead scoring | Rank leads by assigning points for fit and engagement signals so reps work the most promising first. |
| MEDDIC | Qualify a complex deal by verifying metrics, economic buyer, decision criteria, decision process, pain and a champion. ("Metrics, economic buyer, decision criteria, decision process, identify pain, champion".) |
| MQL | Pass a lead to sales only after it meets defined marketing fit and engagement criteria. ("Marketing qualified lead".) |
| multithreading | Build relationships with several stakeholders in an account so the deal survives losing any single contact. |
| mutual action plan | Agree a shared, dated list of steps both buyer and seller must complete to reach a signed deal. |
| NRR | Divide starting recurring revenue plus expansion minus contraction and churn by starting revenue for the same customers. ("Net revenue retention".) |
| pipeline coverage | Divide open pipeline value by the remaining quota to check whether enough deals exist to hit target. |
| pipeline hygiene | Clean the pipeline by updating stages, close dates and amounts, and closing out stale or dead deals. |
| QBR | Hold a quarterly review with the customer covering results delivered, goals, risks and the plan for next quarter. ("Quarterly business review".) |
| quota attainment | Measure each rep's closed revenue as a percentage of their assigned quota for the period. |
| sales cadence | Follow a fixed sequence of timed calls, emails and messages to each prospect until they respond or it ends. |
| sales cycle | Measure the elapsed time from opportunity creation to close and look for stages where deals stall. |
| sales velocity | Compute revenue per day as opportunities times win rate times deal size, divided by sales cycle length. |
| speed to lead | Measure and minimize the time between a lead arriving and the first sales contact attempt. |
| SPIN selling | Ask situation, problem, implication and need-payoff questions in sequence so the buyer articulates the value themselves. ("Situation, problem, implication, need-payoff selling".) |
| SQL | Treat a lead as a real opportunity only after sales confirms fit, need and intent to buy. ("Sales qualified lead".) |
| trial close | Test buyer readiness with a low-stakes question before asking for the order, then address any hesitation raised. |
| upsell | Offer an existing customer a higher tier, larger plan or more volume of what they already buy. |
| weighted pipeline | Forecast revenue by multiplying each open deal's value by the win probability of its stage. |
| whitespace analysis | Map which products each account does not yet own to find untapped expansion opportunities. |
| win rate | Divide deals won by all deals closed, won or lost, to judge sales effectiveness. |

## 31. Customer support and customer experience (43)

| Leading word | What it makes the agent do |
|---|---|
| abandonment rate | Report the share of callers or chatters who leave the queue before reaching an agent. |
| after-call work | Account for the wrap-up time agents spend on notes, tagging and follow-ups after each contact. |
| AHT | Track talk, hold and after-call work time per contact without letting speed override resolution quality. ("Average handle time".) |
| ASA | Measure the average wait from a contact entering the queue until an agent answers it. ("Average speed of answer".) |
| backlog | Count open, unresolved tickets and their age to judge whether the team is keeping up. |
| calibration session | Have graders score the same interactions together and align on the QA rubric until scores agree. |
| CES | Ask how easy it was to get the issue handled and treat high effort as a loyalty risk. ("Customer effort score".) |
| chat concurrency | Set and measure how many chat conversations one agent handles at once without hurting quality. |
| close the loop | Follow up with customers who gave feedback, especially detractors, and tell them what changed. |
| contact drivers | Group contacts by underlying reason to find which product or process issues create the most volume. |
| contact rate | Divide support contacts by orders or active customers to see demand independent of business growth. |
| cost per contact | Divide total support operating cost by contacts handled to compare channels and efficiency changes. |
| CSAT | Ask customers to rate satisfaction with a specific interaction and report the share of positive ratings. ("Customer satisfaction score".) |
| customer journey map | Lay out every step and touchpoint a customer goes through, marking friction and emotions at each. |
| de-escalation | Calm an upset customer by acknowledging feelings, lowering tension and steering toward a concrete next step. |
| deflection | Resolve the customer's question through self-service content so no agent ticket gets created. |
| disposition codes | Tag every closed contact with a standard reason and outcome code so volumes can be analyzed later. |
| empathy statement | Acknowledge the customer's feelings and situation in words before moving on to the fix. |
| Erlang C | Estimate agents needed to hit a target service level from contact volume and average handle time. |
| first contact resolution | Measure and design for solving the customer's issue fully in the first interaction, with no follow-up needed. |
| first response time | Measure the elapsed time from ticket creation to the first human reply sent to the customer. |
| goodwill credit | Offer a discretionary credit or refund to repair the relationship after a service failure. |
| IVR | Design the automated phone menu that identifies the caller's need and routes or resolves it before an agent. ("Interactive voice response".) |
| KCS | Capture and update knowledge articles as part of solving each ticket, reusing them for later cases. ("Knowledge-centered service".) |
| macro | Use a saved, reusable reply template and personalize it to the specific ticket before sending. |
| moments of truth | Identify the few interactions where the customer forms a lasting judgment and prioritize getting those right. |
| occupancy | Calculate the share of logged-in agent time spent handling contacts versus waiting for the next one. |
| omnichannel | Keep one continuous customer history across phone, chat, email and social so context follows the customer. |
| proactive support | Contact customers about a known issue before they notice it or reach out themselves. |
| QA scorecard | Grade sampled interactions against a fixed weighted rubric of required behaviors and outcomes. |
| reopen rate | Count tickets reopened after closing to catch premature closures and fixes that did not hold. |
| schedule adherence | Compare when agents were actually available against their planned schedule and flag gaps by interval. |
| self-service | Let customers solve issues themselves through help articles, portals or bots before needing an agent. |
| sentiment analysis | Classify the emotional tone of customer messages as positive, neutral or negative to spot trends. |
| service recovery paradox | Treat a well-handled failure as a chance to leave the customer more loyal than before. |
| shrinkage | Account for paid agent time lost to breaks, training, meetings and absence when planning staffing. |
| skills-based routing | Send each contact to an agent whose tagged skills, language or product knowledge match its need. |
| tiered support | Route simple issues to frontline agents and pass harder ones up to specialist or engineering levels. |
| time to resolution | Measure the elapsed time from ticket creation until the issue is actually solved and closed. |
| transfer rate | Count the share of contacts passed to another agent or queue and treat high rates as a routing failure. |
| voice of the customer | Collect and synthesize customer feedback from tickets, surveys and calls into themes that drive changes. |
| warm transfer | Brief the next agent live and introduce the customer before handing over, so the customer never repeats themselves. |
| WFM | Forecast contact volume, then schedule and manage staff intraday to hit service levels at lowest cost. ("Workforce management".) |

## 32. Finance and accounting (42)

| Leading word | What it makes the agent do |
|---|---|
| accrual | Record revenue when earned and expenses when incurred, not when cash moves. |
| AR aging | Bucket unpaid invoices by days outstanding to spot collection risk. ("Accounts receivable aging".) |
| ASC 606 | Recognize revenue with the five-step contract model as each performance obligation is satisfied. ("Accounting Standards Codification Topic 606".) |
| burn rate | Measure the net cash the business spends each month after any incoming cash. |
| capitalize vs expense | Decide whether a cost creates a multi-period asset on the balance sheet or hits the current income statement. |
| chart of accounts | Map every transaction to a defined account code in the company's structured list of ledger accounts. |
| COGS | Separate the direct costs of delivering the product or service from operating expenses when computing gross margin. ("Cost of goods sold".) |
| contribution margin | Subtract variable costs from revenue to show what each unit adds toward covering fixed costs. |
| cutoff | Check entries near period end so each transaction lands in the correct period. |
| DCF | Value an asset by projecting its future cash flows and discounting them back to present value. ("Discounted cash flow".) |
| deferred revenue | Hold cash received for undelivered goods or services as a liability until they are delivered. |
| depreciation | Spread a fixed asset's cost over its useful life as a periodic expense instead of expensing it upfront. |
| discount rate | Apply the required rate of return to convert future cash flows into present value. |
| double-entry bookkeeping | Record every transaction as equal debits and credits so the books always balance. |
| driver-based forecast | Build projections from operational inputs like volume and price instead of extrapolating totals. |
| DSO | Measure the average number of days it takes to collect cash after a sale is invoiced. ("Days sales outstanding".) |
| EBITDA | Measure operating profit before interest, taxes, depreciation and amortization to compare core performance. ("Earnings before interest, taxes, depreciation and amortization".) |
| flux analysis | Compare each account against prior periods and explain every change above a set threshold. |
| free cash flow | Subtract capital expenditures from operating cash flow to show the cash truly available. |
| GAAP | Follow standard accounting rules so figures stay comparable and defensible to auditors. ("Generally accepted accounting principles".) |
| gross margin | Subtract cost of goods sold from revenue and express the remainder as a share of revenue. |
| IRR | Find the discount rate that makes a project's NPV zero and compare it with the hurdle rate. ("Internal rate of return".) |
| journal entry | Document each adjustment with its date, accounts, debit and credit amounts and a clear explanation. |
| LTV to CAC | Compare customer lifetime value with acquisition cost to judge whether growth pays for itself. ("Lifetime value to customer acquisition cost ratio".) |
| matching principle | Book expenses in the same period as the revenue they helped produce. |
| materiality | Ignore discrepancies too small to change a reader's decision and focus on the ones that would. |
| month-end close | Finalize the period's books through a fixed sequence of entries, reviews and sign-offs. |
| NPV | Discount every future cash flow to today and sum them to judge whether an investment creates value. ("Net present value".) |
| performance obligation | Split a contract into each distinct promise and recognize revenue as each one is delivered. |
| prepaid expense | Record advance payments as an asset and expense them over the periods they cover. |
| rolling forecast | Extend the forecast a fixed number of periods ahead every time a period closes. |
| runway | Divide cash on hand by net monthly burn to estimate the months until cash runs out. |
| segregation of duties | Split initiating, approving, recording and reconciling a transaction across different people to prevent error and fraud. |
| sensitivity analysis | Change one key assumption at a time and show how much the result moves. |
| straight-line | Spread a cost or revenue evenly across each period of its useful life or term. |
| subledger | Keep detailed transaction records in a supporting ledger and tie its total to the general ledger control account. |
| three-statement model | Build linked income statement, balance sheet and cash flow projections so every change flows through all three. |
| trial balance | List every account's balance and confirm total debits equal total credits before reporting. |
| true-up | Adjust an estimated balance to the actual amount once the real figure is known. |
| variance analysis | Break the gap between actual and budgeted results into its drivers, such as price and volume. |
| WACC | Blend the costs of debt and equity by their weights to set the hurdle rate for investments. ("Weighted average cost of capital".) |
| working capital | Track current assets minus current liabilities to judge short-term liquidity. |

## 33. Business strategy and competition (35)

| Leading word | What it makes the agent do |
|---|---|
| 7 Powers | Test whether an advantage gives both higher returns and durable defense using Helmer's seven sources of power. |
| Ansoff matrix | Classify growth options as market penetration, market development, product development or diversification and rank their risk. |
| barriers to entry | List the obstacles such as capital, regulation or brand that keep new competitors out of the market. |
| BCG matrix | Sort business units by market growth and relative market share into stars, cash cows, question marks and dogs. ("Boston Consulting Group matrix".) |
| blue ocean | Look for uncontested market space by creating new demand instead of fighting rivals on existing features. |
| bundling and unbundling | Decide whether to sell offerings together to capture more value or split them apart to attack an incumbent's bundle. |
| business model canvas | Fill the nine blocks, from customer segments and value proposition to channels, revenue, costs and partners, on one page. |
| commoditization | Check whether products have become interchangeable so buyers choose mainly on price. |
| commoditize your complement | Make products that pair with yours cheap or free so demand and margin flow to your own product. |
| core competency | Name the few hard-to-copy capabilities the firm does best and build strategy around them. |
| cost leadership | Pursue the lowest cost position in the industry so the firm can win on price and still profit. |
| counter-positioning | Adopt a business model that incumbents cannot copy without damaging their existing business. |
| differentiation strategy | Win by offering something customers value and will pay a premium for rather than by having the lowest cost. |
| disruptive innovation | Watch for cheaper, simpler entrants that start at the low end and move upmarket to displace incumbents. |
| economies of scale | Check whether unit cost falls as volume grows and whether that gives the leader a cost edge. |
| economies of scope | Look for shared assets that make producing several related products cheaper together than apart. |
| experience curve | Assume unit costs fall predictably as cumulative volume grows, and price or plan capacity to ride that decline. |
| first-mover advantage | Weigh whether entering a market early creates lasting gains or just lets followers learn from the pioneer's mistakes. |
| flywheel | Map the self-reinforcing loop where each step feeds the next so momentum compounds over time. |
| freemium | Give a free basic tier to attract users at scale and charge for premium features that a minority buys. |
| innovator's dilemma | Check whether serving today's best customers is blinding the incumbent to a low-end threat that later replaces it. |
| LTV to CAC ratio | Compare the lifetime value of a customer with the cost of acquiring them to judge growth efficiency. ("Lifetime value to customer acquisition cost ratio".) |
| network effects | Check whether each added user makes the product more valuable to every other user. |
| PESTEL | Scan political, economic, social, technological, environmental and legal factors shaping the market. ("Political, economic, social, technological, environmental, legal".) |
| Porter's five forces | Assess rivalry, buyer power, supplier power, substitutes and new entrants to judge how profitable an industry can be. |
| pricing power | Test whether the firm can raise prices without losing meaningful volume to competitors. |
| razor and blades | Price the base product low and earn profit from recurring sales of consumables or complements. |
| Rule of 40 | Check that revenue growth rate plus profit margin adds to at least 40 percent for a software business. |
| stuck in the middle | Flag strategies that chase both low cost and differentiation and end up winning on neither. |
| switching costs | Measure the money, time and risk a customer faces when moving to a competitor. |
| two-sided market | Treat the business as a platform serving two linked user groups and decide which side to attract or subsidize first. |
| value chain | Break the business into its primary and support activities to find where value and cost arise. |
| vertical integration | Weigh owning upstream suppliers or downstream channels against buying from the market. |
| VRIO | Test each resource for value, rarity, costly imitation and organizational support to find sustained advantage. ("Value, rarity, imitability, organization".) |
| where to play | Choose the specific markets, customers and channels to compete in, paired with a clear plan to win there. |

## 34. Economics and game theory (41)

| Leading word | What it makes the agent do |
|---|---|
| adverse selection | Ask whether hidden information makes the worst risks most eager to sign up, skewing the pool. |
| arbitrage | Spot the same asset priced differently in two markets, a gap that simultaneous trades would close for riskless profit. |
| backward induction | Solve a sequential game by reasoning from the final move back to the first. |
| Coase theorem | Ask whether clear property rights and low bargaining costs would let parties fix an externality themselves. |
| comparative advantage | Assign work to whoever gives up the least to do it, even if another is better at everything. |
| consumer surplus | Measure the gap between what buyers would pay and what they actually pay, summed across buyers. |
| credible commitment | Check whether a player can be held to a promise or threat, given its incentives when the time comes. |
| deadweight loss | Quantify the value destroyed when a tax, price control or monopoly blocks mutually beneficial trades. |
| dominant strategy | Identify a choice that is best for a player no matter what the others choose. |
| externality | Identify costs or benefits a decision imposes on third parties who are not part of the deal. |
| free-rider problem | Spot people who enjoy a shared benefit without paying for it, and expect underprovision. |
| hyperbolic discounting | Model people as overweighting immediate rewards, so their plans for later reverse when later arrives. |
| incentive compatibility | Design rules so each participant does best by acting honestly and as the designer intends. |
| information asymmetry | Map who knows more than whom in a transaction and how that gap shapes behavior. |
| Lucas critique | Assume relationships seen in past data may break once a policy changes people's expectations and behavior. |
| marginal analysis | Compare the extra benefit and extra cost of one more unit before deciding to expand or cut. |
| marginal cost | Judge each extra unit by the added cost it creates, not by the average cost so far. |
| mechanism design | Work backward from the desired outcome to rules that make self-interested players produce it. |
| moral hazard | Check whether insulating someone from risk makes them take more risk, and add safeguards against it. |
| Nash equilibrium | Find the outcome where no player gains by changing strategy alone, given what others do. |
| Pareto efficiency | Check whether anyone could be made better off without making someone else worse off. |
| perverse incentive | Check whether a reward or rule encourages the very behavior it was meant to stop. |
| price discrimination | Consider charging different customers different prices for the same good based on willingness to pay. |
| price elasticity | Estimate the percentage change in quantity demanded for each percentage change in price. |
| principal-agent problem | Look for gaps between what the delegator wants and what the delegate is rewarded to do. |
| prisoner's dilemma | Check whether each party's self-interested choice leaves everyone worse off than mutual cooperation would. |
| public good | Check whether a good is non-rival and non-excludable, and expect markets to underprovide it without collective funding. |
| regulatory capture | Check whether a regulator now serves the firms it oversees instead of the public it was meant to protect. |
| rent-seeking | Flag effort spent capturing existing value through rules or lobbying rather than creating new value. |
| repeated game | Model how future interactions let reputation, reward and punishment sustain cooperation today. |
| revealed preference | Infer what people value from the choices they actually make, not from what they say. |
| Schelling point | Find the obvious option people would converge on to coordinate without talking to each other. |
| screening | Design a menu of offers so informed parties reveal their hidden type by the option they choose. |
| signaling | Look for costly actions an informed party takes to credibly reveal hidden quality to others. |
| subgame perfect equilibrium | Keep only strategies whose threats and promises stay optimal at every later decision point, discarding empty threats. |
| tit for tat | Cooperate on the first move, then copy whatever the other player did on the previous move. |
| tragedy of the commons | Flag shared resources that individuals will overuse because no one bears the full cost. |
| transaction costs | Account for the costs of searching, negotiating and enforcing a deal when comparing markets, contracts or firms. |
| Vickrey auction | Award the item to the highest sealed bid at the second-highest price, so bidding true value is optimal. |
| winner's curse | Shade bids down, since winning a common-value auction suggests you overestimated the item's value. |
| zero-sum game | Test whether one side's gain must equal the other's loss, or whether value can be created. |

## 35. Two-sided marketplaces and gig platforms (34)

| Leading word | What it makes the agent do |
|---|---|
| acceptance rate | Track the share of offered jobs that providers accept rather than decline or ignore. |
| aggregation theory | Analyze how owning demand and the user relationship lets a platform commoditize suppliers and gain leverage. |
| atomic network | Identify the smallest self-sustaining group of users that works on its own before expanding. |
| background check | Screen providers against criminal, identity and other public records before letting them serve customers. |
| cancellation rate | Measure how often booked transactions are cancelled and by which side. |
| cherry-picking | Detect providers accepting only the most lucrative jobs and leaving the rest unfilled. |
| chicken-and-egg problem | Plan which side to attract first, since neither side joins without the other already present. |
| deferred acceptance | Run the Gale-Shapley algorithm to get a stable matching where no two participants both prefer each other to their partners. |
| disintermediation | Check for buyers and providers moving repeat transactions off the platform to avoid fees. |
| earnings guarantee | Promise providers a minimum payout for set hours to attract supply, and track its subsidy cost. |
| escrow | Hold the customer's payment until the service is delivered, then release it to the provider. |
| fill rate | Compute the share of posted requests or jobs that providers actually accepted and completed. |
| GMV | Report total transaction value flowing through the platform before fees, refunds and discounts. ("Gross merchandise value".) |
| hard side | Focus acquisition effort on the side that is scarcer and harder to recruit, since it gates growth. |
| KYC | Verify each participant's real identity with documents before allowing payouts or transactions. ("Know your customer".) |
| liquidity | Measure how reliably a request on either side finds a match within an acceptable time. |
| managed marketplace | Have the platform vet providers, set prices or guarantee quality instead of only listing them. |
| market congestion | Check whether too many offers or requests overwhelm participants and slow or break matching. |
| market density | Concentrate supply and demand in a small area so matches are close, fast and frequent. |
| multi-homing | Account for providers or customers who use competing platforms at the same time. |
| no-show rate | Measure how often a booked provider or customer fails to appear without cancelling. |
| rating inflation | Discount average ratings because scores cluster near the maximum, and use relative or tail measures instead. |
| single-player mode | Give early users standalone tool value so the product is useful before the network reaches liquidity. |
| subsidy side | Pick which side gets discounts or free access to attract it, and recover costs from the paying side. |
| supply elasticity | Estimate how much provider supply rises or falls when pay, price or incentives change. |
| supply-demand ratio | Compare available providers to open requests by area and time to find imbalances. |
| surge pricing | Raise prices temporarily when demand outstrips supply to ration demand and pull in more providers. |
| take rate | Express platform revenue as a percentage of gross transaction value and check it against provider and customer tolerance. |
| time to fill | Measure elapsed time from a request being posted until a provider commits to it. |
| trust and safety | Design controls that protect users from fraud, abuse and harm during platform transactions. |
| two-sided reviews | Let both customers and providers rate each other after a transaction to build mutual accountability. |
| utilization rate | Measure the share of a provider's available hours that are filled with paid work. |
| winner-take-all | Assess whether strong network effects let one platform capture most of a market. |
| worker classification | Check whether platform controls over providers risk treating contractors as legal employees. |

## 36. Operations, lean and supply chain (40)

| Leading word | What it makes the agent do |
|---|---|
| 5S | Organize the workspace by sorting, setting in order, shining, standardizing and sustaining the arrangement. ("Sort, set in order, shine, standardize, sustain".) |
| A3 report | Fit the problem, current state, root cause, countermeasures and follow-up on one structured page. |
| ABC analysis | Classify items into A, B and C tiers by share of total value and control A items most tightly. |
| andon | Signal a problem visibly the moment it appears so help arrives and the line can stop. |
| bullwhip effect | Expect small demand swings to amplify upstream and share real demand data to dampen them. |
| Cpk | Measure how well a process's spread and centering fit inside the specification limits. ("Process capability index".) |
| cross-docking | Move inbound goods straight to outbound transport without putting them into storage. |
| DMAIC | Work a problem through define, measure, analyze, improve and control phases in order. ("Define, measure, analyze, improve, control".) |
| EOQ | Size each order to minimize the combined cost of ordering and holding inventory. ("Economic order quantity".) |
| FIFO | Process or ship the oldest items first so nothing ages or expires in the queue. ("First in, first out".) |
| first pass yield | Measure the share of units completed correctly the first time without rework. |
| fishbone diagram | Brainstorm possible causes of a problem grouped under categories like people, methods, machines and materials. |
| FMEA | Score each potential failure by severity, occurrence and detection, then fix the highest risks first. ("Failure mode and effects analysis".) |
| gage R&R | Check how much measured variation comes from the measurement system before trusting the data. ("Gage repeatability and reproducibility".) |
| gemba walk | Go observe the real work where it happens before drawing conclusions about the process. |
| heijunka | Level the volume and mix of work evenly over time instead of processing big batches. |
| hoshin kanri | Cascade a few breakthrough objectives down every level of the organization with catchball and regular review. |
| inventory turns | Divide cost of goods sold by average inventory to judge how fast stock moves. |
| jidoka | Build the process to stop itself on a defect so a person fixes the cause before work continues. |
| just-in-time | Produce or deliver items only when needed and in the needed quantity to minimize inventory. |
| line balancing | Spread tasks across stations so each station's work content fits within takt time. |
| muda | Find and remove activities that use resources without adding value for the customer. |
| OEE | Measure equipment output as availability times performance times quality. ("Overall equipment effectiveness".) |
| OTIF | Count an order as delivered well only when it arrives on time and complete. ("On time in full".) |
| PDCA | Run small improvement cycles that plan a change, test it, check results, then standardize or adjust. ("Plan, do, check, act".) |
| poka-yoke | Design the step so the mistake cannot happen or gets caught the instant it does. |
| queueing theory | Model arrivals and service rates and expect waits to explode as utilization nears full. |
| reorder point | Trigger replenishment when stock falls to expected lead-time demand plus safety stock. |
| S&OP | Reconcile demand forecasts with supply and capacity plans in one regular cross-team decision cycle. ("Sales and operations planning".) |
| safety stock | Hold buffer inventory sized to cover variability in demand and supplier lead time. |
| service blueprint | Map customer-facing steps alongside the backstage processes and systems that support them. |
| single-piece flow | Move items through steps one at a time instead of waiting to fill batches. |
| SIPOC | Scope a process by listing its suppliers, inputs, steps, outputs and customers before changing it. ("Suppliers, inputs, process, outputs, customers".) |
| Six Sigma | Cut process variation with data until defects fall to about 3.4 per million opportunities. |
| SMED | Cut changeover time by converting setup steps into ones done while the process still runs. ("Single-minute exchange of die".) |
| standard work | Document the current best method and follow it consistently as the baseline for improvement. |
| statistical process control | Chart the process over time and react only to signals beyond its control limits. |
| takt time | Pace work to customer demand by dividing available working time by units demanded. |
| theory of constraints | Find the single bottleneck limiting throughput and improve it before optimizing anything else. |
| TPM | Prevent equipment breakdowns by making operators own routine care alongside planned maintenance. ("Total productive maintenance".) |

## 37. Project and program management (40)

| Leading word | What it makes the agent do |
|---|---|
| benefits realization | Define the expected business benefits up front and measure whether they actually arrive after delivery. |
| Brooks's law | Avoid adding people to a late project because onboarding and coordination costs make it later. |
| change control board | Send change requests to a named group that approves, rejects or defers them against the baseline. |
| change request | Log any proposed scope, schedule or cost change formally with its impact before anyone acts on it. |
| cone of uncertainty | Widen estimate ranges early in a project and narrow them only as decisions and facts accumulate. |
| contingency reserve | Set aside budgeted time or money for identified risks and track its drawdown separately from base estimates. |
| crashing | Shorten the schedule by adding resources to critical path tasks where the cost per day saved is lowest. |
| critical chain | Schedule around constrained resources, strip padding from tasks and pool it into shared project buffers. |
| earned value | Compare planned value, earned value and actual cost to measure schedule and cost performance objectively. |
| fast tracking | Shorten the schedule by running planned sequential tasks in parallel and flag the added rework risk. |
| Gantt chart | Lay tasks out as bars on a timeline showing start, end, duration and links between tasks. |
| go/no-go decision | Hold a formal checkpoint before launch where named owners confirm readiness criteria or stop the release. |
| gold plating | Refuse to add unrequested extras beyond agreed scope even when they seem cheap or nice. |
| hypercare | Plan a period of heightened support and monitoring right after go-live before handing over to business as usual. |
| iron triangle | Treat scope, time and cost as linked so changing one forces a stated trade-off in another. |
| management by exception | Set tolerances for time, cost and scope and escalate only when a forecast breaches them. |
| management reserve | Hold a separate budget for unknown unknowns outside the baseline, released only by management approval. |
| Monte Carlo simulation | Run many randomized schedule or cost scenarios and report finish dates as probability percentiles, not one date. |
| Parkinson's law | Set tight, explicit deadlines because work expands to fill whatever time is allowed. |
| PERT | Weight each task estimate as optimistic plus four times most likely plus pessimistic, divided by six. ("Program evaluation and review technique".) |
| planning fallacy | Correct optimistic estimates by checking them against actual durations of similar past projects. |
| PMO | Apply standard governance, templates and portfolio reporting across projects through a central oversight function. ("Project management office".) |
| probability-impact matrix | Score each risk on likelihood and impact, then rank risks by where they fall on the grid. |
| project charter | Write a short authorizing document naming the objective, sponsor, scope, budget and the project manager's authority. |
| project sponsor | Name the single senior owner who funds the project, owns the business case and resolves escalations. |
| RAG status | Rate each workstream red, amber or green against agreed thresholds and explain every non-green rating. ("Red, amber, green status".) |
| RAID log | Track risks, assumptions, issues and dependencies in one list, each with an owner and next action. ("Risks, assumptions, issues and dependencies log".) |
| residual risk | Assess the risk that remains after mitigations are applied instead of assuming mitigation removes it. |
| resource leveling | Shift task dates so no person or team is booked beyond capacity, accepting a possibly later finish. |
| risk appetite | State how much risk the organization will accept and judge every risk response against that limit. |
| risk register | Record each risk with likelihood, impact, owner, trigger and mitigation, then review it on a fixed cadence. |
| rolling wave planning | Plan near-term work in detail and keep later work at summary level until it draws closer. |
| scope baseline | Freeze the approved scope statement and work breakdown as the reference point for judging every later change. |
| stage gate | Split the project into phases and require an explicit go, hold or kill review between them. |
| steering committee | Route strategic decisions, escalations and funding calls to a senior sponsor group rather than the delivery team. |
| student syndrome | Expect work to start late against padded estimates and schedule early checkpoints to counter it. |
| three-point estimate | Estimate each task with optimistic, most likely and pessimistic values and derive an expected duration. |
| total float | Calculate how long each task can slip without delaying the project end date. |
| waterfall model | Finish requirements, design, build, test and deployment in strict sequence, completing each phase before starting the next. |
| watermelon project | Test reported green status against actual evidence to find red problems hidden underneath. |

## 38. Leadership, management and hiring (40)

| Leading word | What it makes the agent do |
|---|---|
| 30-60-90 day plan | Set concrete goals for a new hire's first thirty, sixty and ninety days in the role. |
| 360 feedback | Collect feedback on a person from their manager, peers and direct reports, not just one source. |
| BARS | Rate candidates or employees against concrete behavior examples written for each score level. ("Behaviorally anchored rating scale".) |
| bus factor | Count how many people could leave before work stalls, then spread knowledge to raise that number. |
| career ladder | Define each level with explicit expectations so promotions follow clear, shared criteria. |
| commander's intent | State the purpose and desired end state so people can adapt the plan without asking permission. |
| culture add | Assess what new perspective a candidate brings rather than how closely they match the current team. |
| disagree and commit | Voice objections openly before the decision, then fully back the final decision once it is made. |
| eNPS | Ask employees how likely they are to recommend the workplace, then subtract percent detractors from percent promoters. ("Employee net promoter score".) |
| exit interview | Ask departing employees why they are leaving and record the reasons to spot patterns. |
| growth mindset | Treat ability as something effort can improve and frame mistakes as chances to learn. |
| halo effect | Guard against letting one strong trait inflate ratings of a person's unrelated skills. |
| hiring scorecard | Define the outcomes and competencies a role needs before interviewing, then rate candidates against them. |
| maker's schedule | Protect long uninterrupted blocks for builders and batch meetings so they do not fragment deep work. |
| managing up | Align proactively with your manager's goals and style, keep them informed and bring solutions with problems. |
| matrix organization | Give people both a functional manager and a project manager, and spell out who decides what. |
| nine-box grid | Plot employees on performance against potential to guide development and succession decisions. |
| OKR | Set a qualitative objective with a few measurable key results that show whether it was met. ("Objectives and key results".) |
| one-on-one | Hold a regular private meeting between manager and report where the report owns the agenda. |
| Peter principle | Check that promotions are based on ability in the next role, not just success in the current one. |
| PIP | Give an underperformer clear expectations, support and a deadline, with stated consequences if unmet. ("Performance improvement plan".) |
| psychological safety | Make it safe for people to raise concerns, admit mistakes and ask questions without fear of punishment. |
| quality of hire | Judge recruiting by new hires' later performance and retention, not just hiring speed or volume. |
| radical candor | Give direct, specific feedback while showing genuine care for the person receiving it. |
| recency bias | Weigh performance across the whole review period, not just the most recent weeks. |
| regretted attrition | Track departures of people you wanted to keep separately from total turnover. |
| SBI feedback | Describe the situation, the observed behavior and its impact instead of judging the person's character. ("Situation, behavior, impact".) |
| servant leadership | Lead by removing obstacles and meeting the team's needs rather than directing from above. |
| situational leadership | Match the direction and support you give to each person's skill and commitment on the specific task. |
| skip-level | Meet directly with people two levels down to hear unfiltered views about their team and manager. |
| SMART goals | Write goals that are specific, measurable, achievable, relevant and bound to a deadline. ("Specific, measurable, achievable, relevant, time-bound".) |
| span of control | Count each manager's direct reports and keep that number within a workable range. |
| stack ranking | Rank employees against each other on a forced curve rather than rating each against a fixed standard. |
| STAR method | Ask for the situation, task, action taken and result when probing or answering behavioral questions. ("Situation, task, action, result".) |
| stay interview | Ask current employees what keeps them and what might make them leave before they resign. |
| structured interview | Ask every candidate the same job-related questions and score answers against a fixed rubric. |
| succession planning | Identify and develop ready backups for key roles before those roles become vacant. |
| Tuckman's stages | Diagnose whether a team is forming, storming, norming or performing and adjust leadership to match. |
| two-pizza team | Keep each team small enough that two pizzas could feed it, roughly six to ten people. |
| work sample test | Have candidates do a realistic task from the job and assess the work they produce. |

## 39. Negotiation, persuasion and rhetoric (44)

| Leading word | What it makes the agent do |
|---|---|
| accusation audit | List every negative thing the counterpart might think about you and name them aloud before they raise them. |
| Ackerman model | Set a target price, open at 65 percent, then raise offers to 85, 95 and 100 percent in shrinking steps. |
| ad hominem | Flag and avoid attacks on the person instead of the argument they actually made. |
| anchoring | Open with a deliberate first number that pulls the other side's expectations toward your goal. |
| authority principle | Cite credible experts, credentials or recognized standards to make the message more trusted. |
| BATNA | Identify the best fallback option if talks fail, and use it to judge every offer. ("Best alternative to a negotiated agreement".) |
| bracketing | Open as far from your target as their offer is, so splitting the difference lands on your goal. |
| burden of proof | Decide which side must supply evidence for a claim and hold that side to it. |
| calibrated questions | Ask open 'how' and 'what' questions that get the other side to work on your problem. |
| commitment and consistency | Tie the request to values or commitments the audience already stated so agreeing feels consistent. |
| contrast principle | Present a costlier or worse option first so the next option you offer looks better by comparison. |
| distributive bargaining | Treat the deal as a fixed amount to split and claim as much value as possible. |
| door-in-the-face | Make a large request expected to be refused, then follow with the smaller request you actually want. |
| ELM | Match the message to audience motivation and ability, using strong arguments for engaged listeners and simple cues otherwise. ("Elaboration likelihood model".) |
| enthymeme | Build an argument that leaves an unstated premise the audience already believes, then check that hidden premise holds. |
| ethos | Establish the speaker's credibility, expertise and good character before asking the audience to agree. |
| expanding the pie | Add issues or create joint value so both sides gain before dividing anything up. |
| foot-in-the-door | Secure agreement to a small request first, then build toward a larger related request. |
| framing | Present the same facts from the angle that makes your preferred choice look most natural. |
| good cop bad cop | Recognize or stage one tough and one friendly negotiator so the friendly offer seems generous. |
| inoculation | Warn the audience about an opposing argument and refute a weak version first so they resist it later. |
| interests not positions | Look past stated demands to the underlying needs and design options that satisfy those needs. |
| kairos | Choose the opportune moment and tailor the message to what the situation makes urgent now. |
| labeling | Name the other side's likely emotion aloud, starting with 'it sounds like', to defuse or confirm it. |
| liking principle | Build rapport through similarity, genuine compliments and cooperation so the other side is more willing to say yes. |
| logos | Persuade with evidence, data and a clear chain of reasoning the audience can follow. |
| logrolling | Trade concessions on issues you value less for gains on issues you value more. |
| loss aversion | Describe what the audience stands to lose by not acting, since losses weigh more than gains. |
| low-ball technique | Recognize when someone secures agreement at an attractive price and then adds costs after commitment is made. |
| MESO | Present several offers of equal value to you at once and learn from which one they prefer. ("Multiple equivalent simultaneous offers".) |
| mirroring | Repeat the last few key words the other person said to prompt them to keep explaining. |
| Monroe's motivated sequence | Order a persuasive speech as attention, need, satisfaction, visualization, then a call to action. |
| nibble | Ask for a small extra concession just before closing, or watch for the other side doing it. |
| pathos | Appeal to the audience's emotions and values with vivid stakes, stories and human impact. |
| principled negotiation | Separate people from the problem, focus on interests, invent options for mutual gain and use objective criteria. |
| reciprocity | Give something of value first so the other party feels obliged to return the favor. |
| reservation price | Set your walk-away point in advance and reject any offer worse than it. |
| Rogerian argument | Restate the opposing view fairly and find common ground before presenting your own position. |
| scarcity | Highlight limited availability or a real deadline to raise the perceived value of acting now. |
| social proof | Show that similar people already chose this option to make it feel safe and normal. |
| stasis theory | Locate the real point of disagreement by asking whether the dispute is about fact, definition, quality or procedure. |
| tactical empathy | Show you understand the other side's feelings and view to lower resistance and build trust. |
| Toulmin model | Structure an argument as claim, grounds, warrant, backing, qualifier and rebuttal, and check each part. |
| ZOPA | Map the overlap between both parties' acceptable ranges before proposing any deal terms. ("Zone of possible agreement".) |

## 40. Cognitive biases and decision science (35)

| Leading word | What it makes the agent do |
|---|---|
| affect heuristic | Separate how you feel about an option from the evidence on its actual risks and benefits. |
| automation bias | Verify automated or model outputs against independent evidence instead of accepting them because a system produced them. |
| availability heuristic | Check real frequencies instead of judging likelihood by how easily vivid or recent examples come to mind. |
| bias blind spot | Check your own reasoning for the same biases you readily spot in other people's judgments. |
| Brier score | Score probabilistic forecasts by mean squared error against actual outcomes, where lower means more accurate. |
| choice architecture | Design defaults, order and presentation of options deliberately, since they shape which choice people make. |
| confirmation bias | Search actively for evidence that would contradict the current hypothesis, not only evidence that supports it. |
| conjunction fallacy | Rate a detailed combined scenario as no more probable than any single one of its parts. |
| curse of knowledge | Write for a reader who lacks your background, defining terms and steps you now take for granted. |
| decoy effect | Recognize how adding a clearly inferior option shifts choices toward the option that dominates it. |
| Dunning-Kruger effect | Discount confident self-assessments from novices and check their skill against objective measures or expert review. |
| endowment effect | Value what you already own or built the same way you would if you did not own it. |
| false consensus effect | Verify how others actually think instead of assuming they share your beliefs, preferences and choices. |
| framing effect | Restate the choice in both gain and loss terms and check the decision stays the same. |
| fundamental attribution error | Consider situational causes before blaming someone's character or competence for an outcome. |
| gambler's fallacy | Treat independent events as independent and never expect a streak to make the opposite outcome due. |
| groupthink | Collect independent views before group discussion and invite dissent so consensus does not suppress doubts. |
| hindsight bias | Judge past decisions by what was knowable at the time, not by how things turned out. |
| illusion of control | Separate outcomes driven by chance from those your actions actually influence, and avoid overstating personal control. |
| mental accounting | Treat money as fungible and flag decisions that change only because funds sit in different mental buckets. |
| motivated reasoning | Notice when a preferred conclusion is shaping the analysis and apply the same scrutiny to both sides. |
| narrative fallacy | Distrust neat causal stories fitted after the fact and check whether the data actually support them. |
| noise audit | Have several judges assess the same cases independently and measure how much their judgments vary. |
| optimism bias | Assume your own project faces the same risks and failure rates as comparable projects. |
| outside view | Start from how comparable cases usually turn out before reasoning about this case's unique details. |
| overconfidence bias | Widen ranges and lower certainty claims, since people's stated confidence usually exceeds their accuracy. |
| precommitment | Lock in decision rules, criteria or thresholds in advance so later temptation or new pressure cannot bend them. |
| prospect theory | Expect people to judge outcomes relative to a reference point and to weigh losses more than gains. |
| representativeness heuristic | Check base rates instead of judging probability by how much a case resembles a stereotype. |
| scope insensitivity | Scale your judgment to the size of the problem, checking that larger stakes get proportionally more weight. |
| self-serving bias | Attribute successes and failures evenly, not crediting skill for wins while blaming luck or others for losses. |
| status quo bias | Evaluate keeping the current state as an active option with its own costs, not a free default. |
| System 2 thinking | Slow down and reason deliberately step by step instead of trusting a fast intuitive answer. |
| wisdom of crowds | Average many independent estimates rather than relying on one expert or a discussed consensus. |
| WYSIATI | Ask what evidence is missing before concluding, instead of building a confident story from only the visible facts. ("What you see is all there is".) |

## 41. Management consulting and structured problem solving (27)

| Leading word | What it makes the agent do |
|---|---|
| 2x2 matrix | Plot options on two key dimensions to sort them into four contrasting quadrants. |
| 3Cs | Analyze the strategic situation through the company, its customers and its competitors. ("Company, customers, competitors".) |
| action title | Write each slide headline as a full-sentence conclusion rather than a topic label. |
| benchmarking | Compare performance against peers or best practice to size the gap and set targets. |
| don't boil the ocean | Skip exhaustive analysis and do only the analyses that could change the answer. |
| driver tree | Decompose the target metric into its mathematical drivers to locate which one moves the result. |
| ghost deck | Draft the slide headlines and empty placeholders for the whole storyline before doing the analysis. |
| Harvey balls | Rate options against criteria with quarter-filled circles so qualitative comparisons scan at a glance. |
| horizontal logic | Check that the slide headlines read alone, in order, form a complete and coherent argument. |
| hypothesis-driven | Start from a likely answer and gather only the evidence that proves or disproves it. |
| issue tree | Break the problem into a branching tree of sub-questions until each branch can be answered with analysis. |
| Marimekko chart | Plot segments as variable-width stacked bars so market size and share appear together in one chart. |
| McKinsey 7S | Check alignment across strategy, structure, systems, shared values, style, staff and skills when diagnosing an organization. |
| outside-in | Analyze the business from external data, customers and competitors before relying on internal views. |
| parking lot | Record off-topic items for later so the discussion stays on the agenda. |
| pre-wire | Brief key stakeholders one by one before the meeting so the final presentation holds no surprises. |
| pyramid principle | Lead with the main answer, then group the supporting arguments beneath it in logical order. |
| quick wins | Identify high-impact, low-effort actions that can be delivered right away to build momentum. |
| scenario analysis | Model base, upside and downside cases to show the range of plausible outcomes. |
| SCQA | Frame the story as situation, then complication, then the question it raises, then the answer. ("Situation, complication, question, answer".) |
| should-cost | Build the expected cost bottom-up from inputs to test whether a price or spend is fair. |
| so what | State what each finding means for the decision instead of reporting the fact on its own. |
| three horizons | Split the portfolio into core business, emerging growth and future options and plan each on its own timeline. |
| top-down vs bottom-up | Estimate the number from aggregate totals and from a unit-level build, then explain any gap. |
| vertical logic | Make sure every element on a slide directly supports that slide's headline. |
| waterfall chart | Show how a starting value bridges to an ending value through each positive and negative contribution. |
| zero-based budgeting | Justify every cost from zero instead of adjusting last period's budget up or down. |

## 42. Research methods and science (43)

| Leading word | What it makes the agent do |
|---|---|
| allocation concealment | Hide the upcoming group assignment from recruiters until each participant is enrolled, so nobody can steer who gets treatment. |
| attrition bias | Compare who dropped out of each group and check whether missing participants could distort the outcome. |
| Bradford Hill criteria | Judge a causal claim on strength, consistency, temporality, dose-response, plausibility and the other Hill tests. |
| case-control study | Start from people with and without the outcome and compare their past exposures to find candidate causes. |
| conceptual replication | Test the same hypothesis with different methods or measures to see whether the finding generalizes. |
| conflict of interest | Disclose and weigh funding or affiliations that could bias the design, analysis or reporting. |
| CONSORT | Report a randomized trial using the standard checklist and participant flow diagram. ("Consolidated standards of reporting trials".) |
| construct validity | Check that the measure actually captures the concept it claims to measure, not something adjacent. |
| convenience sample | Flag samples drawn from whoever was easy to reach as unrepresentative of the target population. |
| demand characteristics | Check whether participants could guess the hypothesis and change their behavior to match it. |
| direct replication | Repeat the original study with the same materials, procedure and analysis to test whether the finding holds. |
| dose-response | Check whether the outcome changes consistently as exposure increases, strengthening a causal claim. |
| double-blind | Hide group assignment from both participants and researchers so expectations cannot bias the outcomes. |
| ecological fallacy | Avoid drawing conclusions about individuals from data aggregated at the group level. |
| external validity | Check whether the findings generalize beyond the study's sample, setting and conditions. |
| file drawer problem | Account for unpublished null results before drawing conclusions from the published record alone. |
| funnel plot | Plot each study's effect against its precision and check for asymmetry that signals small-study or publication bias. |
| garden of forking paths | Count every analysis choice made after seeing data as a hidden multiple comparison that inflates false positives. |
| GRADE | Rate the certainty of a body of evidence as high, moderate, low or very low with stated reasons. ("Grading of recommendations assessment, development and evaluation".) |
| HARKing | Refuse to present hypotheses invented after seeing the results as if they were planned beforehand. ("Hypothesizing after the results are known".) |
| Hawthorne effect | Account for people changing their behavior simply because they know they are being observed. |
| heterogeneity | Measure how much results vary across studies before trusting a single pooled estimate. |
| hierarchy of evidence | Rank sources by study design, trusting systematic reviews and trials above case reports and expert opinion. |
| intention-to-treat | Analyze every participant in the group they were randomized to, regardless of dropout or noncompliance. |
| inter-rater reliability | Have independent raters code the same items and measure their agreement before trusting the coding. |
| internal validity | Check whether the design rules out alternative explanations for the observed effect within the study. |
| longitudinal study | Follow the same subjects over time with repeated measurements to observe change within individuals. |
| manipulation check | Measure whether the intervention actually changed the intended state before interpreting effects on the outcome. |
| meta-analysis | Pool effect estimates from many comparable studies statistically, weighting each by its precision. |
| operationalize | Turn an abstract concept into a specific, measurable variable with a stated procedure for measuring it. |
| peer review | Have independent experts scrutinize methods, analysis and conclusions before the work is accepted or published. |
| per-protocol analysis | Analyze only participants who followed their assigned treatment, and report it beside the intention-to-treat result. |
| pilot study | Run a small trial version first to test procedures, feasibility and measures before the full study. |
| placebo control | Compare the treatment against an inert look-alike so expectation effects are separated from the real effect. |
| positive control | Include a condition known to produce the effect to prove the method can detect it. |
| PRISMA | Report a systematic review with the standard checklist and a flow diagram of records screened and excluded. ("Preferred reporting items for systematic reviews and meta-analyses".) |
| RCT | Assign subjects to treatment or comparison groups at random so differences in outcome reflect the treatment. ("Randomized controlled trial".) |
| registered report | Get the study design peer reviewed and accepted before results exist, so publication does not depend on outcomes. |
| replication crisis | Treat single striking findings with suspicion and check whether independent teams have reproduced them. |
| reverse causation | Check whether the supposed outcome actually drives the supposed cause rather than the other way around. |
| risk of bias | Rate each included study on randomization, blinding, missing data and selective reporting before trusting its result. |
| STROBE | Report an observational study using the standard checklist items for design, setting, participants, bias and limitations. ("Strengthening the reporting of observational studies in epidemiology".) |
| systematic review | Search for all relevant studies with a documented, reproducible strategy and explicit inclusion criteria before synthesizing. |

## 43. Journalism, editing and technical documentation (35)

| Leading word | What it makes the agent do |
|---|---|
| admonition | Put notes, tips, cautions and warnings in labeled callouts separate from the main steps. |
| AP style | Apply Associated Press rules for numbers, dates, titles, abbreviations and punctuation. |
| burying the lede | Check that the key point is not hidden below background or minor details, and move it up. |
| Chicago style | Apply Chicago Manual of Style rules for citations, capitalization and punctuation. |
| churnalism | Avoid republishing press releases or wire copy without original reporting or verification. |
| controlled vocabulary | Use one approved term for each concept and keep it consistent across all documents. |
| dek | Write a short subheadline under the headline that expands on it and pulls the reader in. |
| developmental edit | Review structure, argument, scope and organization before polishing any sentences. |
| Diataxis | Sort documentation into tutorials, how-to guides, reference and explanation, and keep each type separate. |
| DITA | Structure content as typed, reusable XML topics such as concept, task and reference. ("Darwin information typing architecture".) |
| docs as code | Keep documentation as plain text in version control, reviewed through pull requests and built by CI. |
| embargo | Hold information until the agreed release time and do not publish or share it early. |
| false balance | Avoid presenting a fringe view as equal to well-supported evidence just to seem even-handed. |
| five Ws | Make sure the text answers who, what, when, where, why and how. |
| Flesch-Kincaid | Score readability by sentence and word length, then simplify until the text meets the target grade level. |
| kicker | End the piece with a memorable closing line or quote, often one that echoes the opening. |
| kill your darlings | Cut favorite passages, phrases or tangents that do not serve the reader, however clever they are. |
| lede | Open with the single most important, newsworthy fact or hook in the first sentence. |
| minimize harm | Weigh the harm publication could cause to people involved and limit details that add harm without news value. |
| news peg | Tie the story to a current event or development that explains why it runs now. |
| news values | Judge what to lead with by timeliness, impact, proximity, prominence, conflict and novelty. |
| nut graf | Add an early paragraph that states what the story is about and why it matters now. |
| on the record | Treat statements as quotable with the source's name attached, and flag anything given off the record. |
| proofread | Do a final pass for typos, spelling, punctuation and formatting errors without rewriting content. |
| right of reply | Give the subject of criticism a fair chance to respond before publishing, and include their response. |
| second person | Address the reader directly as 'you' and write instructions as imperatives. |
| sentence case | Capitalize only the first word and proper nouns in headings and titles. |
| serial comma | Put a comma before the final 'and' or 'or' in a list of three or more items. |
| STE | Write with a controlled vocabulary, short sentences and one instruction per sentence. ("Simplified Technical English".) |
| stet | Keep the original wording and disregard the marked change. |
| style guide | Check every usage, formatting and tone choice against the organization's written style rules and apply them consistently. |
| TK | Mark missing facts with a visible placeholder to fill and verify before publication. ("To come".) |
| topic-based authoring | Write self-contained topics that each cover one subject and can be reused or reordered. |
| two-source rule | Confirm every significant claim with at least two independent sources before publishing it. |
| weasel words | Replace vague hedges such as 'some say' or 'arguably' with specific, attributable claims. |

## 44. Military, intelligence and crisis management (42)

| Leading word | What it makes the agent do |
|---|---|
| 1/3-2/3 rule | Use one third of available time for your own planning and leave two thirds for subordinates to plan. |
| Admiralty code | Rate each piece of information separately on source reliability and on credibility of the content itself. |
| analysis of competing hypotheses | List all plausible explanations, score evidence against each, and favor the one with the least evidence against it. |
| backbrief | Have the executor restate the task, intent and plan back to confirm shared understanding before starting. |
| branches and sequels | Prepare contingency options for likely deviations and follow-on plans for each possible outcome. |
| CCIR | Specify exactly which information must be reported to the decision-maker immediately when it appears. ("Commander's critical information requirements".) |
| center of gravity | Identify the one source of strength everything depends on and focus effort there. |
| COP | Maintain one shared, current display of the situation that every responder works from. ("Common operating picture".) |
| course of action | Develop several distinct, feasible options and compare them against criteria before choosing one. |
| culminating point | Detect when continuing the push costs more than it gains and stop or consolidate before then. |
| decision point | Mark in advance where and when a specific decision must be made, with the triggering information named. |
| decisive point | Identify the key event, place or condition that, once secured, gives a marked advantage toward the objective. |
| deconfliction | Coordinate overlapping actors, assets or actions in time and space so they do not interfere or harm each other. |
| economy of force | Spend minimal effort on secondary tasks so maximum effort goes to the main objective. |
| end state | Define the conditions that must exist when the operation is complete before choosing actions to reach them. |
| fog of war | Plan for incomplete, delayed and contradictory information instead of assuming the picture is accurate and current. |
| FRAGO | Issue only the changes to an existing plan instead of rewriting the whole order. ("Fragmentary order".) |
| ICS | Organize the response into command, operations, planning, logistics and finance roles with clear reporting lines. ("Incident command system".) |
| incident action plan | Write objectives, assignments and resources for a fixed operational period, then revise it each period. |
| indications and warning | Define observable signals that precede a threat and monitor them to alert before it happens. |
| intelligence cycle | Run requirements, collection, processing, analysis, dissemination and feedback as a repeating loop driven by the decision maker's needs. |
| IPB | Analyze the environment, terrain and adversary systematically to predict likely enemy courses of action before planning. ("Intelligence preparation of the battlefield".) |
| key assumptions check | List the assumptions underpinning a judgment and test whether each still holds before relying on it. |
| lines of effort | Link tasks into parallel logical threads, each tied to a condition the end state requires. |
| main effort | Name the single priority that gets resources first and subordinate every other task to it. |
| MDMP | Plan by analyzing the mission, developing several courses of action, comparing them, then issuing one order. ("Military decision-making process".) |
| measures of effectiveness | Judge success by changes in the outcome achieved, not by counting tasks performed. |
| METT-TC | Assess mission, enemy, terrain and weather, troops, time and civil considerations before planning. ("Mission, enemy, terrain and weather, troops and support available, time available, civil considerations".) |
| mirror imaging | Avoid assuming others think, value or decide the way you would in their position. |
| mission command | Give the goal and constraints, then let the executor choose the method and act on initiative. |
| OODA loop | Cycle through observing, orienting, deciding and acting faster than conditions change, updating the plan each pass. ("Observe, orient, decide, act".) |
| OPORD | Write the plan as a five-paragraph order covering situation, mission, execution, sustainment and command and signal. ("Operation order".) |
| OPSEC | Identify critical information adversaries could piece together and deny it to them through routine practices. ("Operations security".) |
| PACE plan | Define a primary, alternate, contingency and emergency method for each critical function, with triggers to switch. ("Primary, alternate, contingency, emergency".) |
| PIR | Name the few questions whose answers the decision most depends on and direct collection toward them. ("Priority intelligence requirements".) |
| ROC drill | Walk every participant through the plan step by step in sequence to expose gaps and timing conflicts. ("Rehearsal of concept".) |
| SALUTE report | Report an observation as size, activity, location, unit, time and equipment in that fixed order. ("Size, activity, location, unit, time, equipment".) |
| SITREP | Report current status, actions taken, problems and next steps in a short standard format. ("Situation report".) |
| unified command | Have leads from each involved organization set shared objectives together while keeping their own authority. |
| unity of command | Give each person or unit exactly one superior so no one receives conflicting orders. |
| wargaming | Play each option forward against a thinking opponent's likely reactions to find weaknesses before committing. |
| words of estimative probability | Express likelihood with calibrated terms like likely or almost certainly, tied to consistent probability ranges. |

## 45. Medicine, aviation and safety-critical work (43)

| Leading word | What it makes the agent do |
|---|---|
| ABCs | Address the most immediately life-threatening problems first, in a fixed priority order, before anything else. ("Airway, breathing, circulation".) |
| ALARP | Reduce risk until further reduction would cost grossly more than the safety it buys, and justify the stopping point. ("As low as reasonably practicable".) |
| anchoring bias | Notice when early information is driving the conclusion and deliberately re-weigh later evidence against it. |
| aviate, navigate, communicate | In a crisis, keep the system stable first, then fix direction, and only then report. |
| bow-tie analysis | Map threats leading to one hazardous event and its consequences, with preventive and mitigating barriers on each side. |
| can't-miss diagnosis | Check first for the dangerous possibilities that would be catastrophic to overlook, even when they are unlikely. |
| closed-loop communication | Confirm every instruction was received and completed by having the receiver acknowledge and report back. |
| contraindication | Check for conditions that make an otherwise correct action harmful here, and stop if one is present. |
| crew resource management | Share workload, cross-check each other, and invite challenges to authority so team errors get caught. |
| diagnostic momentum | Question labels inherited from earlier work instead of carrying a prior conclusion forward unchecked. |
| differential diagnosis | List every plausible cause of the observed problem, then rank and test them instead of committing to the first guess. |
| evidence-based medicine | Ground each decision in the best available research evidence, weighed with context, rather than habit or authority. |
| fail-safe | Design every failure so the system defaults to its safest state instead of a dangerous one. |
| fault tree analysis | Start from an unwanted top event and decompose it into the combinations of causes that could produce it. |
| first, do no harm | Prefer doing nothing over an intervention whose risks outweigh its likely benefit. |
| go-around | Abandon an attempt that has gone off its stable path and restart cleanly rather than forcing it through. |
| go/no-go | Set explicit pass or fail criteria beforehand and make a binary proceed or abort call against them. |
| HAZOP | Walk through each step with guide words such as no, more, less or reverse to find hazardous deviations. ("Hazard and operability study".) |
| Hickam's dictum | Consider that several separate causes may explain the findings together instead of forcing one single explanation. |
| hierarchy of controls | Prefer eliminating or engineering out a hazard over warnings, procedures or protective gear. |
| iatrogenic harm | Check whether the intervention itself could cause damage, not only whether the original problem gets fixed. |
| informed consent | Explain risks, benefits and alternatives plainly and get an explicit yes before acting on someone's behalf. |
| lockout/tagout | Isolate energy sources and visibly lock and tag the system before anyone works on it. |
| near miss | Record and investigate events that almost caused harm, treating them as free warnings before a real failure. |
| never event | Treat any serious, preventable harm that should never occur as mandatory to report and investigate. |
| NNT | Express an intervention's benefit as how many cases must be treated for one additional case to benefit. ("Number needed to treat".) |
| normalization of deviance | Flag small rule breaks that became routine because nothing went wrong yet, and restore the original standard. |
| plan continuation bias | Reassess the original plan when conditions change instead of pressing on just because the goal is close. |
| premature closure | Keep alternative explanations open until the evidence confirms one, instead of stopping at the first fitting answer. |
| read-back | Repeat critical instructions or values back verbatim so errors are caught before acting on them. |
| red flags | Scan for specific warning signs that signal a serious problem and escalate immediately when any appear. |
| safety case | Build a structured argument with evidence showing why the system is acceptably safe for its intended use. |
| SBAR | Structure a handoff as situation, background, assessment and recommendation so the receiver can act quickly. ("Situation, background, assessment, recommendation".) |
| sensitivity and specificity | Judge a check by the share of real cases it catches and the share of non-cases it correctly clears. |
| situational awareness | Keep track of the current state, what it means, and what is likely to happen next before acting. |
| SOAP note | Structure the write-up as reported facts, observed data, assessment, then plan, in that order. ("Subjective, objective, assessment, plan".) |
| standard of care | Measure the work against what a competent practitioner would normally do in the same situation. |
| sterile cockpit | Ban unrelated chatter and side tasks during critical phases so full attention stays on the risky step. |
| surgical time-out | Pause right before an irreversible action to verify the target, plan and readiness with everyone involved. |
| Swiss cheese model | Trace how several imperfect safeguards lined up to let a failure through, instead of blaming one layer. |
| threat and error management | Anticipate threats, catch errors early and manage undesired states before they escalate into incidents. |
| two-challenge rule | Raise a safety concern twice, and if it is still ignored, assume the other party is impaired and intervene. |
| watchful waiting | Monitor a low-risk issue with defined checkpoints instead of intervening immediately. |

## 46. Systems thinking and complexity (41)

| Leading word | What it makes the agent do |
|---|---|
| agent-based model | Simulate many individual actors following simple local rules to see what collective patterns emerge. |
| antifragile | Design the system to gain from volatility, stress and small failures, not merely survive them. |
| attractor | Identify the stable patterns the system keeps returning to despite disturbances. |
| balancing loop | Find the goal-seeking cycle that resists change and pushes the system back toward its target. |
| bounded rationality | Assume actors decide with limited information, time and attention, and design the system around those limits. |
| butterfly effect | Treat long-range prediction as unreliable because tiny initial differences can grow into large divergences. |
| causal loop diagram | Map variables and their causal links with polarities to expose the system's feedback structure. |
| cobra effect | Check whether an incentive could reward people for making the targeted problem worse. |
| complex adaptive system | Treat the system as many interacting agents that adapt to each other, so outcomes emerge and resist precise prediction. |
| Cynefin | Classify the situation as clear, complicated, complex or chaotic, then match the response to that domain. |
| double-loop learning | Question the goals and assumptions behind a failing strategy instead of only adjusting the actions taken. |
| emergent behavior | Expect whole-system behavior that no single part shows, and test at the level of the whole system. |
| eroding goals | Flag when a performance gap is being closed by lowering the standard instead of improving actual results. |
| feedback loop | Trace how an output circles back to change its own input before predicting how the system will behave. |
| fixes that fail | Check whether a quick fix relieves the symptom while its side effects bring the problem back worse. |
| Gall's law | Start from a simple working system and evolve it instead of designing a complex one from scratch. |
| iceberg model | Look past visible events to the patterns, structures and mental models that produce them. |
| Jevons paradox | Check whether efficiency gains lower costs enough to raise total consumption of the resource. |
| leverage point | Look for the place where a small change shifts the whole system instead of treating a symptom. |
| limits to growth | Find the constraint that will stall a growth loop and address it before growth stops. |
| nonlinearity | Expect effects out of proportion to causes, and avoid extrapolating straight lines from small changes. |
| overshoot and collapse | Warn when growth outpaces a delayed limit and could exceed capacity before falling sharply. |
| path dependence | Explain the current state through past choices that now constrain which options are realistic. |
| policy resistance | Predict how other actors will push back against an intervention and design for their counteracting goals. |
| reinforcing loop | Identify self-amplifying cycles that drive runaway growth or collapse, and ask what will eventually limit them. |
| requisite variety | Ensure the controller has at least as many possible responses as the disturbances it must handle. |
| resilience | Assess how well the system absorbs shocks and recovers, not only how efficiently it runs. |
| safe-to-fail probe | Run small reversible experiments in complex situations, then amplify what works and dampen what fails. |
| self-organization | Expect structure to arise from local interactions without central control, and shape the enabling conditions. |
| shifting the burden | Spot symptomatic fixes that erode the capacity to apply the fundamental solution. |
| soft systems methodology | Map the messy situation with rich pictures, model each stakeholder worldview, then agree on desirable and feasible changes. |
| stock and flow | Separate accumulated quantities from the rates that fill and drain them before modeling any change. |
| suboptimization | Check that optimizing one part does not degrade the performance of the whole system. |
| success to the successful | Check whether early winners get more resources that lock in their lead while others starve. |
| system boundary | State explicitly what is inside and outside the model before analyzing its behavior. |
| system dynamics | Model the problem as stocks, flows, feedback and delays, then simulate how behavior unfolds over time. |
| systems archetype | Match the problem to a recurring feedback pattern and apply that pattern's known remedy. |
| time delay | Account for lags between an action and its effect that cause overshoot and oscillation. |
| tipping point | Look for the threshold beyond which a small push flips the system into a new state. |
| viable system model | Map operations, coordination, control, intelligence and policy functions to find which one an organization lacks. |
| wicked problem | Treat the problem as having no fixed definition or final solution and plan iterative, stakeholder-shaped responses. |

## 47. Mathematics and formal logic (43)

| Leading word | What it makes the agent do |
|---|---|
| axiom | State the starting assumptions explicitly and derive everything else from them without hidden premises. |
| base case | Handle and verify the smallest or simplest input first, before reasoning about larger ones. |
| big O | Describe how cost grows with input size, ignoring constants, and compare algorithms by that growth. |
| bijection | Confirm a mapping pairs every item on each side with exactly one item on the other. |
| circular reasoning | Reject any argument that assumes its own conclusion somewhere in its premises. |
| closed under | Verify that applying an operation to members of a set always yields another member. |
| commutative | Check whether swapping the order of operands or operations leaves the result unchanged. |
| constructive proof | Prove something exists by actually building or computing an explicit example of it. |
| contrapositive | Prove 'if not B then not A' instead of 'if A then B' when that direction is easier. |
| convex | Exploit that any local minimum is the global minimum, so simple descent methods suffice. |
| counterexample | Disprove a general claim by finding one specific case where it fails. |
| De Morgan's laws | Negate an AND or OR statement by swapping AND with OR and negating each part. |
| diagonal argument | Prove a list is incomplete by building an item that differs from the nth entry at position n. |
| dimensional analysis | Check that units match on both sides of every equation before trusting the numbers. |
| dynamic programming | Solve the problem by breaking it into overlapping subproblems and reusing their stored solutions. |
| epsilon-delta | Prove a limit rigorously by finding, for every output tolerance epsilon, an input distance delta that guarantees it. |
| equivalence class | Group items that are interchangeable under a stated relation and treat each group as one unit. |
| exchange argument | Show any optimal solution can be swapped step by step into the greedy one without getting worse. |
| existence and uniqueness | Show that a solution exists and that no second, different solution exists. |
| fixed point | Iterate a process until applying it again no longer changes the result. |
| infinite descent | Refute a claim by showing any solution yields a strictly smaller one, which cannot continue forever. |
| invariant | Name a property that stays true at every step and check it holds before and after each change. |
| isomorphism | Show two structures match through a structure-preserving bijection, so results proven for one transfer to the other. |
| lemma | Split out a small helper result, prove it once, and cite it in the main argument. |
| local optimum | Check whether a solution is only best among its neighbors rather than best overall. |
| modus ponens | From 'if A then B' and a proven A, conclude B, and never infer A from B. |
| monotonic | Check that the output never decreases, or never increases, as the input grows. |
| necessary and sufficient | Prove both directions, that the condition is required and that it alone guarantees the result. |
| partial order | Order items by a relation that allows incomparable pairs, and do not force them into one ranking. |
| pigeonhole principle | Prove a collision must exist by showing there are more items than slots to put them in. |
| potential function | Define a quantity that strictly changes each step to prove a process terminates or bound its total cost. |
| proof by cases | Split the problem into exhaustive cases and prove the claim separately for each one. |
| proof by contradiction | Assume the claim is false and derive an impossibility, which shows the claim must be true. |
| proof by induction | Prove the claim for the base case, then show that if it holds for n it holds for n plus one. |
| reduction | Transform the new problem into a known, already solved problem and reuse that solution. |
| sound and complete | Check that the method never accepts a wrong answer and never misses a right one. |
| tight bound | Find a limit that the quantity actually reaches, not merely a loose safe estimate. |
| transitive | Before chaining comparisons, check that A related to B and B related to C really implies A related to C. |
| triangle inequality | Check that a direct distance never exceeds the sum of distances through an intermediate point. |
| upper bound | Establish a ceiling the quantity can never exceed and reason from that worst case. |
| vacuous truth | Notice when a rule holds only because no cases exist and flag it as uninformative. |
| well-defined | Check that a definition gives exactly one unambiguous result for every valid input. |
| without loss of generality | Fix one representative case and argue the others follow by the same reasoning or symmetry. |

## 48. Philosophy, argumentation and critical thinking (38)

| Leading word | What it makes the agent do |
|---|---|
| ad populum | Reject treating a claim as true because many people believe or accept it. |
| affirming the consequent | Reject inferring P from Q and "if P then Q", since other causes may produce Q. |
| appeal to authority | Question claims accepted only because someone prestigious said them, especially outside their expertise. |
| argument from ignorance | Refuse to treat a claim as true just because it has not been proven false. |
| argument mapping | Diagram each claim, premise, objection and rebuttal as linked boxes to expose structure and gaps. |
| begging the question | Detect arguments whose conclusion is already assumed in one of their premises. |
| categorical imperative | Test an action by asking whether its maxim could be willed as a universal law without contradiction. |
| consequentialism | Judge an action by its outcomes, weighing expected benefits and harms to everyone affected. |
| denying the antecedent | Reject inferring not Q from not P and "if P then Q", since Q may arise otherwise. |
| doctrine of double effect | Allow a foreseen harm only when it is unintended, not the means, and outweighed by the intended good. |
| epistemic humility | State confidence levels honestly and acknowledge the limits of what can be known. |
| equivocation | Check that each key word keeps the same meaning throughout an argument. |
| fallacy of composition | Avoid assuming that what is true of each part must be true of the whole. |
| false dichotomy | Expose framings that present only two options when more alternatives actually exist. |
| genetic fallacy | Evaluate a claim on its merits rather than on where or from whom it originated. |
| Gettier problem | Test whether a justified true belief is true only by luck rather than through its justification. |
| Gish gallop | Recognize floods of weak claims meant to overwhelm rebuttal and address the strongest few instead. |
| Hanlon's razor | Prefer explanations of incompetence or oversight over malice when interpreting someone's harmful action. |
| hasty generalization | Refuse broad conclusions drawn from too few or unrepresentative examples. |
| hidden premise | Surface the unstated assumptions an argument relies on and test each one explicitly. |
| is-ought gap | Keep factual descriptions separate from value judgments and state the norm that bridges them. |
| loaded question | Spot questions that smuggle in an unproven assumption and answer the assumption first. |
| modus tollens | Reject a hypothesis when a consequence it necessarily predicts turns out to be false. |
| motte and bailey | Catch arguers who retreat to a modest defensible claim when their bolder claim is challenged. |
| moving the goalposts | Hold the success criteria fixed once set instead of changing them after evidence arrives. |
| no true Scotsman | Flag redefinitions of a group made only to exclude counterexamples to a generalization. |
| non sequitur | Point out conclusions that do not logically follow from the stated premises. |
| post hoc ergo propter hoc | Reject the inference that one event caused another merely because it came first. |
| red herring | Identify points that distract from the issue under discussion and steer back to the actual question. |
| reductio ad absurdum | Assume the claim, derive its consequences, and reject it if they reach a contradiction or absurdity. |
| reflective equilibrium | Adjust general principles and specific judgments against each other until they cohere. |
| slippery slope | Challenge claims that one step inevitably leads to an extreme outcome without showing each causal link. |
| special pleading | Flag claims that exempt a favored case from a general rule without justifying the exception. |
| thought experiment | Explore a principle by reasoning through an imagined scenario that isolates the variable in question. |
| tu quoque | Reject rebuttals that dismiss a criticism by pointing out the critic's own inconsistency. |
| valid vs sound | Check both that conclusions follow from premises and that the premises themselves are true. |
| veil of ignorance | Judge a rule's fairness by choosing it without knowing which position in society you would hold. |
| virtue ethics | Judge an action by what a person of good character, honest, fair and wise, would characteristically do. |

## 49. Law, compliance and risk (34)

| Leading word | What it makes the agent do |
|---|---|
| AML | Screen transactions and parties for signs of money laundering and flag suspicious activity for reporting. ("Anti-money laundering".) |
| attorney-client privilege | Keep confidential lawyer communications separate and labeled so their protection is not accidentally waived. |
| breach notification | Identify who must be told about a data breach, by when, and what the notice must contain. |
| chain of custody | Record every handler and transfer of evidence so its integrity can be proven later. |
| change of control | Flag clauses that trigger consent, termination or other rights when a party's ownership changes. |
| compensating control | Add an alternative safeguard that reduces the risk when the primary control cannot be applied. |
| cure period | Find the notice and time a party gets to fix a breach before the other side may terminate. |
| design effectiveness | Check whether a control, as written, would prevent or detect the risk if performed exactly as designed. |
| due diligence | Investigate the facts, records and risks thoroughly before committing to a deal or decision. |
| force majeure | Check which events beyond a party's control excuse performance and what notice is required. |
| four-eyes principle | Require a second qualified person to review and approve before an action takes effect. |
| gap analysis | Compare current practices against each requirement of a standard and list every unmet item with an owner. |
| governing law | Identify which jurisdiction's law controls the contract and flag clauses that read differently under it. |
| indemnification | Identify which party must cover the other's losses from specified claims and under what conditions. |
| inherent risk | Rate each risk as if no controls existed, before judging how much the controls reduce it. |
| KRI | Define a measurable signal with thresholds that warns when exposure to a named risk is rising. ("Key risk indicator".) |
| lawful basis | Identify the legal ground that permits each use of personal data before processing it. |
| legal hold | Preserve all potentially relevant records and suspend routine deletion once litigation is reasonably anticipated. |
| limitation of liability | Find the cap and the excluded damage types that limit how much a party can owe. |
| material breach | Judge whether a failure goes to the contract's core and justifies termination, rather than being a minor breach. |
| NDA | Bind recipients to keep shared confidential information secret and use it only for the stated purpose. ("Non-disclosure agreement".) |
| operating effectiveness | Test that a control actually worked consistently over the period, not merely that it was designed. |
| PII | Find and protect any data that could identify a specific person, alone or combined with other data. ("Personally identifiable information".) |
| redline | Mark every proposed change against the prior draft so each insertion and deletion stays visible. |
| remediation plan | Assign an owner, action and deadline to fix each control gap or finding. |
| representations and warranties | List the factual statements each party asserts in the contract and flag who bears the cost if false. |
| risk matrix | Score each risk by likelihood and impact on a grid to rank which needs attention first. |
| sanctions screening | Check every party against official sanctions lists and escalate any potential match before proceeding. |
| SOC 2 | Design and evidence security, availability and confidentiality controls that pass an independent service organization audit. ("System and organization controls 2".) |
| SOX | Test internal controls over financial reporting and keep documented evidence that they operate. ("Sarbanes-Oxley Act".) |
| statute of limitations | Check the deadline after which a claim can no longer be brought. |
| third-party risk | Assess vendors' security, financial and compliance exposure before onboarding and throughout the relationship. |
| three lines of defense | Assign risk ownership to operations, oversight to risk and compliance, and independent assurance to internal audit. |
| tone at the top | Check that leadership visibly models and enforces the ethical and compliance standards expected of staff. |

## 50. Education, learning and coaching (38)

| Leading word | What it makes the agent do |
|---|---|
| active listening | Reflect back and paraphrase what the person said before responding, to confirm understanding. |
| ADDIE | Build training through analysis, design, development, implementation and evaluation phases in order. ("Analyze design develop implement evaluate".) |
| advance organizer | Preview the big picture and how new material connects to prior knowledge before the details. |
| andragogy | Treat adult learners as self-directed, link content to their experience and real problems, and explain why it matters. |
| backward design | Define the desired outcomes and evidence of learning first, then plan activities that lead there. |
| Bloom's taxonomy | Pitch learning objectives at a chosen cognitive level, from remembering and understanding up to evaluating and creating. |
| deliberate practice | Design focused practice on specific weaknesses just beyond current skill, with immediate feedback. |
| desirable difficulty | Add effortful challenges that slow initial progress but strengthen long-term retention and transfer. |
| differentiated instruction | Adjust content, process and product to each learner's readiness, interests and needs instead of teaching one way. |
| dual coding | Pair words with matching visuals such as diagrams or timelines so ideas are encoded two ways. |
| elaborative interrogation | Prompt the learner to ask and answer why and how a fact is true. |
| exit ticket | End a session with a short question that reveals whether each learner grasped the key point. |
| expertise reversal effect | Reduce guidance and worked examples for advanced learners because extra support starts to hinder them. |
| far transfer | Test whether learners can apply a skill in contexts that differ substantially from how it was taught. |
| Feynman technique | Explain the concept in simple words as if teaching a novice, then fix the gaps that appear. |
| flipped classroom | Assign direct instruction as pre-work and spend live session time on practice, discussion and problem solving. |
| formative assessment | Check understanding during learning with low-stakes questions and adjust teaching based on the results. |
| Gagne's nine events | Sequence a lesson from gaining attention through practice, feedback, assessment and transfer in nine ordered steps. |
| gradual release | Model the skill, practice it together with the learner, then have them work independently. |
| GROW model | Structure a coaching conversation through the goal, current reality, options, and what the person will do. ("Goal reality options will".) |
| interleaving | Mix different problem types within practice instead of drilling one type in a single block. |
| Kirkpatrick model | Evaluate training at four levels covering reaction, learning, behavior change and business results. |
| Kolb's learning cycle | Move learners through concrete experience, reflection, abstract conceptualization and active experimentation in turn. |
| learning objectives | Write specific, measurable statements of what learners will be able to do after the lesson. |
| mastery learning | Require the learner to reach a set competence level on each unit before moving on. |
| metacognition | Prompt the learner to plan, monitor and evaluate their own thinking and learning strategies. |
| motivational interviewing | Draw out the coachee's own reasons for change with open questions and reflections instead of persuading them. |
| productive failure | Let learners attempt a hard problem before instruction, then use their failed attempts to teach the concept. |
| retrieval practice | Make the learner recall answers from memory before showing them, rather than rereading the material. |
| rubric | Define explicit criteria and performance levels so work is graded consistently and learners know expectations. |
| scaffolding | Give temporary support such as hints and partial structure, then remove it as the learner gains competence. |
| self-explanation | Prompt learners to explain each step of an example or solution in their own words. |
| spaced repetition | Schedule reviews of material at increasing intervals instead of cramming everything into one session. |
| summative assessment | Measure what was learned at the end of a unit against the stated objectives. |
| think-pair-share | Have learners think alone, discuss with a partner, then share conclusions with the whole group. |
| UDL | Design materials with multiple means of engagement, representation and expression so every learner can access them. ("Universal design for learning".) |
| worked example | Show a fully solved problem step by step before asking the learner to solve similar ones. |
| zone of proximal development | Pitch tasks just beyond what the learner can do alone but within reach with guidance. |

## 51. Engineering and quantitative estimation (34)

| Leading word | What it makes the agent do |
|---|---|
| accelerated life testing | Stress parts beyond normal conditions to provoke failures quickly, then extrapolate lifetime with a model. |
| Amdahl's law | Cap the expected overall speedup by the fraction of work the improvement cannot touch. |
| bathtub curve | Model failure rate as high early, flat during useful life, then rising as parts wear out. |
| Big O notation | Describe how cost grows with input size, ignoring constant factors and lower-order terms. |
| bottleneck | Find the single stage with the lowest capacity, because it limits the throughput of the whole system. |
| boundary conditions | State the values and constraints at the edges of the system before solving it. |
| central limit theorem | Treat sums or averages of many independent variations as roughly normal when estimating combined spread. |
| conservation of energy | Check that energy in equals energy out plus the change in stored energy, counting losses. |
| control volume | Draw a boundary around the system and account for everything that flows in and out. |
| derating | Run components below their rated limits to extend life and add reliability margin. |
| design of experiments | Plan test runs that vary several factors systematically to measure their effects and interactions efficiently. |
| error propagation | Track how uncertainty in each input carries through the calculation into the final result. |
| first-order approximation | Keep only the constant and linear terms and drop higher-order corrections to get a quick usable answer. |
| free body diagram | Isolate one object and draw every external force acting on it before writing equations. |
| GD&T | Specify part features with standard datum, form and position controls instead of loose plus-minus tolerances. ("Geometric dimensioning and tolerancing".) |
| headroom | Keep spare capacity between normal operating load and the hard limit. |
| limiting case | Test the formula at extreme inputs like zero or infinity to see if results make sense. |
| lumped element model | Collapse a distributed system into a few discrete elements with single values before analyzing its behavior. |
| MTBF | Estimate reliability as the average operating time between failures of a repairable system. ("Mean time between failures".) |
| natural frequency | Find the frequency a structure vibrates at freely and keep operating loads away from it. |
| Nyquist rate | Sample at more than twice the highest frequency of interest to avoid aliasing. |
| PID controller | Correct error using proportional, integral and derivative terms tuned to balance speed, overshoot and stability. ("Proportional-integral-derivative".) |
| Reynolds number | Compute the ratio of inertial to viscous forces to judge whether a flow is laminar or turbulent. |
| root sum square | Combine independent errors as the square root of the sum of their squares, not a straight sum. |
| safety factor | Size capacity as a stated multiple of the expected maximum load. |
| scaling law | Express how an output grows with size or load as a power law before extrapolating. |
| signal-to-noise ratio | Compare the size of the real effect against background variation before trusting a measurement. |
| significant figures | Report results with no more digits of precision than the least precise input supports. |
| square-cube law | Account for area growing with the square and volume with the cube when scaling size. |
| steady state | Analyze the system after transients settle, when inputs and outputs no longer change over time. |
| stress concentration | Check holes, notches and sharp corners, where local stress far exceeds the nominal stress. |
| time constant | Characterize how fast a system responds, using the time to reach about 63 percent of change. |
| tolerance stack-up | Add up the tolerances of every part in a chain to check the assembly still fits. |
| worst-case analysis | Set every input to its least favorable extreme at once and confirm the system still works. |
