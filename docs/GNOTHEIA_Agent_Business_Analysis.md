# GNOTHEIA AGENT: Business Analysis

| | |
|---|---|
| **Document** | GNOTHEIA AGENT, Business Analysis |
| **Version** | 4.0 |
| **Date** | 10 December 2026 |
| **Author** | Business Analysis and Delivery |
| **Organization** | Gratex International |
| **Programme** | InnovAIte, work package WP7, GNOTHEIA ECOSYSTEM |
| **Status** | Baseline for implementation |
| **Approved by** | |
| **Related documents** | GNOTHEIA AGENT Solution Design, GNOTHEIA Operational Protocols 1 to 9, WP7 Umbrella Document |

### Version history

The analysis has evolved with the delivery. Each version below records the decisions made in workshops and reviews up to its date. The detailed list of changes, with the affected sections and identifiers, is in appendix F.

| Version | Date | Main changes |
|---|---|---|
| 1.0 | 15 October 2026 | First baseline for implementation |
| 2.0 | 17 November 2026 | Claim records shown as one row per claim with its current version. Explanation requests made precise: transitions on the request detail, result editable only in progress, reason required for cancellation. Reference data catalogues turned into independent tags |
| 3.0 | 19 November 2026 | Rule lifecycle simplified: an active rule is edited directly, deactivation is final and rules are never deleted. Reference data items are disabled instead of deleted. A version is shown with its order within the claim |
| 3.1 | 26 November 2026 | A new rule is active as soon as it is saved, and deactivating a rule requires a reason |
| 3.2 | 1 December 2026 | Quarantine made precise for documents that cannot be extracted |
| 4.0 | 10 December 2026 | Fraud evaluation with the new role Fraud Specialist, rule set on every rule, fraud requests in Explainability, JSON download of the fraud result, filter by verdict in the rule evaluation, new chapter 10 describing every screen, Administrator without access to explanation requests |

---

## Contents

| Chapter | Title |
|---|---|
| 1 | Introduction |
| 2 | Business context |
| 3 | The GNOTHEIA ECOSYSTEM and the place of the AGENT |
| 4 | Scope |
| 5 | Stakeholders, actors and roles |
| 6 | Domain model |
| 7 | Business processes |
| 8 | Use cases |
| 9 | Screen requirements |
| 10 | User interface |
| 11 | Business rules catalogue |
| 12 | Output wording and the recommendation boundary |
| 13 | Traceability and audit |
| 14 | Non functional requirements |
| 15 | Acceptance criteria |
| 16 | Risks and open questions |
| A | HITL reason catalogue |
| B | Reference data baseline |
| C | Glossary |
| D | Requirement origin |
| E | Fraud indicator rule baseline |
| F | Change log |

---

## 1. Introduction

### 1.1 Purpose of this document

This document is the business analysis of the GNOTHEIA AGENT. It states what the application has to do, for whom, under what rules and within what boundaries, in terms that a business stakeholder can agree to and a development team can build from.

It answers four questions in order. What business problem is being solved. Where the application sits in the GNOTHEIA ECOSYSTEM and what it is responsible for. How the work of a claims adjuster is supported, step by step. What information the application has to hold, present and record so that an assessment remains defensible after the fact.

The document is deliberately written at the level of business analysis. It specifies behaviour, information and rules. It does not specify Angular components, database tables, REST payloads or class structures. Those belong to the solution design, which is derived from this document and refines it.

### 1.2 Intended audience

| Audience | What they should take from this document |
|---|---|
| Business owner and claims operations | Confirmation that the described behaviour matches how claims are actually handled and where the boundary of the adjuster's authority lies |
| Solution architect and development team | A complete and unambiguous statement of required behaviour, information and rules to design and build against |
| Quality assurance | The use cases, business rules and acceptance criteria against which the delivered application is tested |
| Compliance, legal and data protection | The regulatory positioning of the application, the wording constraints on its outputs and the audit trail it produces |
| Programme management and the funding authority | Evidence that the application was specified before it was built and that the human in the loop principle is designed in rather than asserted |

### 1.3 How to read this document

Chapters 2 to 5 establish the context and are readable by any stakeholder. Chapter 6 defines the information model in business terms and is the reference for every later chapter. Chapters 7 and 8 describe the processes and the use cases and are the core of the specification. Chapters 9 to 12 state what the user has to see, how the screens are laid out and how outputs have to be worded. Chapters 13 to 15 cover audit, quality attributes and acceptance. Chapter 16 records what is still open.

A reader who needs only the essential picture should read chapters 2, 3, 7 and 12.

### 1.4 Conventions and notation

| Convention | Meaning |
|---|---|
| **MUST** | A mandatory requirement. The delivered application is not accepted without it. |
| **SHOULD** | A strong recommendation. A deviation is permitted but has to be recorded as a decision. |
| **MAY** | An option left to the design or to a later delivery stage. |
| **UC-nn** | Use case identifier, chapter 8 |
| **BR-nn** | Business rule identifier, chapter 11 |
| **NFR-nn** | Non functional requirement identifier, chapter 14 |
| **AC-nn** | Acceptance criterion identifier, chapter 15 |
| **OPEN-nn** | Open question, chapter 16 |
| `monospace` | A code, an identifier or a literal value |
| Capitalized ECOSYSTEM names | A named component of the GNOTHEIA ECOSYSTEM, for example POLYCONTEXT PROCESSOR |

Terms written in small capitals in the ecosystem documentation, such as POLYCONTEXT, are written here in ordinary capitals for readability. Their meaning is unchanged and is fixed in the glossary in appendix C.

### 1.5 Source material

This analysis draws on the following inputs.

| Input | Contribution |
|---|---|
| Claim handling practice at the pilot insurer | The description of the problem, the working sequence of an adjuster and the vocabulary used in chapters 2 and 7 |
| WP7 umbrella document and ecosystem references | The component landscape, the system boundary and the responsibility split in chapter 3 |
| GNOTHEIA Operational Protocols 1 to 9 | The governance obligations reflected in chapters 7, 11 and 12, in particular Protocol 5 for the explanation path |
| Property insurance product conditions | The structure of the reference data and the scope of the SBVR rule base in chapter 6 |
| EU AI Act and GDPR as applicable to decision support | The constraints in chapter 2.4 and the wording rules in chapter 12 |
| Workshops with claims adjusters | The screen content requirements in chapter 9 and the feedback classification in appendix A |
| GNOTHEIA AGENT Fraud Evaluation Specification 0.19 and the fraud prevention directives of the pilot insurer | The fraud evaluation in 6.17 and P8, the Fraud Specialist role and the fraud indicator rules in appendix E |

---

## 2. Business context

### 2.1 The problem in claim handling

A property claim is assessed by a person who has to establish one thing: whether what happened falls within what was agreed. To establish it, the adjuster has to hold several bodies of information in mind at once.

The claim file. A property claim typically arrives with twenty to thirty documents of mixed type and quality. A first notification of loss, photographs of the damage, an expert report, invoices, proof of payment, correspondence, sometimes a police or fire brigade report or a meteorological statement.

The policy. The conditions that applied on the date of loss, which may differ from the conditions in force today, together with the coverages, the insured subjects and the limits that the particular policy carries.

The rules. The obligations and exclusions that the conditions and the applicable legislation impose, which are not written as a checklist anywhere. They are distributed across tens of pages of product conditions and are reconstructed by the adjuster for every claim.

Three consequences follow, and they are the business problem this application addresses.

**Cognitive load.** The assembly work is repeated for every claim and consumes a large share of the handling time before any judgment is made.

**Inconsistency.** Two adjusters working the same file can reach different conclusions, not because they disagree on the facts but because they reconstructed a different set of obligations from the same conditions.

**Weak traceability.** When a decision is questioned months later, the reasoning that led to it is rarely recorded in a form that can be reconstructed. What is recorded is the outcome.

### 2.2 Business objectives

| ID | Objective | Why it matters |
|---|---|---|
| OBJ-01 | Present the claim context and the applicable rules to the adjuster in one assembled, readable form | Removes the repeated assembly work that precedes every judgment |
| OBJ-02 | State, rule by rule, whether the file satisfies the rule, contradicts it or does not settle it | Turns an unstructured reading task into an inspectable list of findings |
| OBJ-03 | Name explicitly what the file does not contain | Directs the adjuster to the missing evidence rather than to a conclusion |
| OBJ-04 | Keep the claim decision with the adjuster and record it outside this application | Preserves professional accountability and the regulatory position of the system |
| OBJ-05 | Record what the system knew, which rules it applied, under what conditions and what the adjuster observed | Makes an assessment reconstructable after the fact |
| OBJ-06 | Collect structured professional feedback on the quality of the assessment | Provides the signal needed to improve the rule base, the extraction and the model |

### 2.3 Expected benefits

| Benefit | Beneficiary | How it arises |
|---|---|---|
| Shorter time to first substantive judgment | Claims operations | The assembly of context, documents and applicable rules is done before the adjuster opens the claim |
| More consistent assessment across adjusters | Claims operations, quality management | The same rule base is applied to comparable claims in a comparable way |
| Faster identification of what is missing from a file | Claims operations, the customer | Unresolved rules name the evidence that would settle them, so a request to the customer is made once rather than in several rounds |
| Defensible record of an assessment | Compliance, legal, internal audit | Every evaluation retains its inputs, its rule set, its environment and its outcome |
| Measurable quality of the AI support | Model governance | Classified feedback makes the failure modes countable rather than anecdotal |

### 2.4 Constraints set by the regulatory framework

The regulatory framing shapes the design from the start. Three constraints follow from it directly.

**The system recommends, it does not decide.** The application presents an assessment. The claim is decided by the claims handler and the decision is recorded in the insurer's claim system. This is what keeps the system in the category of decision support rather than automated decision making, and it has to hold in the behaviour of the application and in the wording of every output it produces. Chapter 12 turns this into binding wording rules.

**Every assessment has to be attributable and reconstructable.** Who saw what, when, produced by which model under which conditions, against which rules. Chapter 13 states the resulting obligations.

**The human contribution has to be recorded, not assumed.** A statement that a human reviewed an AI output has no value unless the review left a trace. Chapters 7.5 and 7.6 specify where that trace is created.

These constraints are the reason for design choices that would otherwise look like preferences. The absence of a single summarising verdict on the recommendation card, the permanent notice that cannot be dismissed, the refusal to pre select feedback reasons and the binding of every assessment to the environment that produced it all follow from this chapter.

### 2.5 Success measures

The application is not successful because it was delivered. It is successful if the following can be shown in operation.

| ID | Measure | Target condition |
|---|---|---|
| SM-01 | Share of evaluated claim versions opened by an adjuster | The assessment is used rather than bypassed |
| SM-02 | Time from opening a claim to the first recorded action on it | Lower than the handling time of the comparable manual process |
| SM-03 | Share of assessments on which feedback is recorded | High enough to make the classification statistically usable |
| SM-04 | Distribution of feedback reasons over time | Concentrations identify where the pipeline underperforms, and they move as defects are corrected |
| SM-05 | Share of unresolved rules that a later version resolves | Indicates whether naming the missing evidence actually leads to it being obtained |
| SM-06 | Number of assessments that could not be reconstructed on request | Zero |

---

## 3. The GNOTHEIA ECOSYSTEM and the place of the AGENT

### 3.1 Why the ecosystem is relevant to this analysis

The GNOTHEIA AGENT is not a standalone application. It is the human facing surface of an ecosystem that assembles, evaluates, monitors and explains claim assessments. Almost every requirement in this document depends on something that another component produces, and the analysis is only readable if the division of work is clear first.

### 3.2 Ecosystem components

| Component | Responsibility | Relationship to the AGENT |
|---|---|---|
| GNOTHEIA POLYCONTEXT PROCESSOR | Orchestration backend. Receives claim material, assembles the claim context, selects the applicable rules, invokes the evaluation, stores versions and evaluations and exposes them for review | The AGENT reads from it and writes to it through services. It is the only backend the AGENT talks to |
| GNOTHEIA KNOWLEDGE EXTRACTOR | Converts incoming documents of mixed format into text and metadata usable for evaluation | Produces the extracts the evaluation reads. The AGENT shows the documents as filed, not the extracts |
| GNOTHEIA CORE AI MODEL | The language model that evaluates the claim context against the selected rules | Produces the assessment the AGENT presents. The AGENT never calls it directly |
| GNOTHEIA JUDGING MODEL | Monitors and validates selected model outputs in the background | Not visible in the AGENT. Its findings belong to quality monitoring |
| GNOTHEIA REPOSITORY | The system of record for claim contexts, evaluations, rules, prompts and reference data | Reached only through the processor |
| GNOTHEIA PANOPTUS | Collects logs, traces and metrics | Receives the trace identifier that the AGENT displays, which is how a displayed assessment is tied to its log |
| GNOTHEIA EXPLAINABILITY MONITOR | Produces document level attribution for a model output | Supplies the material for an explanation. The AGENT registers and tracks the request for one |
| GNOTHEIA AGENT | The web application through which humans inspect assessments, record feedback and maintain the rule base and reference data | The subject of this document |

### 3.3 The system boundary

The insurer's own environment stays outside the ecosystem. Customer channels, document management, policy administration, claim administration and the settlement decision remain with the insurer and remain the systems of record for those things.

The ecosystem begins where selected claim context and claim documents are handed over for decision support processing. The handover is explicit and mediated. The ecosystem receives what it needs to assemble, evaluate, explain and audit an assessment, and nothing more.

| Area | Responsible |
|---|---|
| Customer communication channels | Insurer |
| Document management and custody of originals | Insurer |
| Claim administration, settlement and closure | Insurer |
| Authority over the claim decision | Insurer, exercised by the adjuster |
| Assembly of the claim context and its versions | GNOTHEIA |
| Extraction of knowledge from documents | GNOTHEIA |
| Selection and application of rules | GNOTHEIA |
| AI assisted evaluation and its explanation | GNOTHEIA |
| Audit trail of GNOTHEIA processing | GNOTHEIA |

The consequence for this analysis is that the AGENT has no claim lifecycle of its own. It does not open, assign, reserve, settle or close claims. It presents an assessment of material that the insurer's systems own, and it hands the conclusion back to a person who records it where it belongs.

### 3.4 What the AGENT is

The GNOTHEIA AGENT is the web application through which human users work with the GNOTHEIA ECOSYSTEM. It is the operationalization of the human in the loop principle. Every AI generated assessment produced by the POLYCONTEXT PROCESSOR is shown here, inspected by a professional and closed by a recorded human judgment.

It serves four kinds of work, and the application is organized accordingly.

| Workspace | Purpose |
|---|---|
| Claim Assessor workspace | Inspection of evaluated claim versions, their evidence and their rule verdicts, and the recording of professional feedback |
| Administrator workspace | Maintenance of the SBVR rule base, the insurance reference data and the feedback reason catalogue |
| Explainability workspace | Registration, tracking and resolution of requests for an explanation of how the model reached a recommendation |
| Fraud indicator review | A fraud evaluation of a claim version against fraud indicator rules, started and read by the Fraud Specialist in a tab of the claim detail, see 6.17 |

### 3.5 What the AGENT is not

| It is not | Because |
|---|---|
| A decision system | It neither approves nor rejects a claim. It presents findings and a recommendation |
| A claim handling system | The decision, the status change and the closure of a claim are recorded in the insurer's system |
| A document management system | Documents originate in the insurer's document management. The AGENT displays them and does not take custody of them |
| A rules authoring environment for the model | The rule base it maintains is business content. The prompt engineering and the model configuration are not maintained here |
| A reporting or analytics product | It records the material from which quality can be measured. The measurement belongs to monitoring |
| A fraud detection system | It points to fraud indicators that deserve a closer look. It does not label, score, block or route a claim, see 6.17 |

### 3.6 Technology frame

The following are constraints on the solution rather than analysis findings. They are stated because several requirements in later chapters depend on them.

| Aspect | Constraint |
|---|---|
| Form of the application | Web application, single page, no installed client |
| Authentication and session | Central identity provider using OpenID Connect, so that every action is attributable |
| Access to data | Exclusively through the services of the POLYCONTEXT PROCESSOR. The application MUST NOT access the database directly |
| Language of the interface | English throughout, including reference data, the feedback catalogue and generated recommendations. The only exception is the original text of a rule, which is a verbatim quotation from a source document and stays in the language of that document |
| Deployment | Containerized, deployable in the insurer's environment or in a hosted variant |
| Observability | The application participates in distributed tracing so that a displayed assessment can be tied to the processing that produced it |

---

## 4. Scope

### 4.1 In scope

| ID | Capability | Summary |
|---|---|---|
| SC-01 | Claim record overview | A searchable, sortable, paginated list of the claim versions the authenticated user may see, with their processing status |
| SC-02 | Claim detail presentation | One working surface showing the assessment, its provenance, the claim and policy context, the documents, the rule verdicts and the recorded feedback |
| SC-03 | Document inspection | Access to the content of every document attached to a version, together with the attributes extracted from it |
| SC-04 | Rule verdict inspection | Rule by rule presentation of the formal requirement, the verdict and the reasoning behind it |
| SC-05 | Evaluation provenance | Presentation of the model, rule set, prompt template, trace identifier and inference environment of the displayed evaluation |
| SC-06 | Evaluation trigger | The ability to start a new evaluation of the displayed version |
| SC-07 | Version and evaluation history | Access to earlier versions of the claim and to earlier evaluations of a version |
| SC-08 | HITL feedback | Recording a classified professional observation on an assessment and viewing the observations already recorded |
| SC-09 | Saved assessment record | Download of the displayed version and evaluation as a document for the claim file |
| SC-10 | Explanation requests | Raising a request for an explanation, tracking its status and collecting its result |
| SC-11 | Rule base maintenance | Creation, versioning and retirement of SBVR rules with their rule set and their scoping attributes |
| SC-12 | Reference data maintenance | Maintenance of the insurance vocabularies used to scope rules |
| SC-13 | Feedback catalogue maintenance | Maintenance of the HITL reason catalogue offered to adjusters |
| SC-14 | Role based access | Presentation and permission of every capability according to the role of the authenticated user |
| SC-15 | Fraud indicator evaluation | A manual evaluation of the displayed version against the fraud indicator rule set, kept apart from the assessment and available only to the Fraud Specialist |

### 4.2 Out of scope

| ID | Excluded | Rationale |
|---|---|---|
| OS-01 | The claim decision, status change, reserve and settlement | These belong to the insurer's claim system and are the basis of the regulatory position of the application |
| OS-02 | Customer facing communication | No letter, e mail or portal message to a claimant originates here |
| OS-03 | Ingestion of claim material | Material is handed over to the ecosystem by the insurer's systems. The AGENT does not import it |
| OS-04 | Document storage and custody | Originals stay in the insurer's document management |
| OS-05 | Production of the explanation itself | The AGENT registers a request and holds its result. The explanation is prepared by an analyst outside the application |
| OS-06 | Prompt engineering and model configuration | Maintained in the processor and its repositories, not in the AGENT |
| OS-07 | Model training and tuning | Governed by the tuning protocol. Feedback collected here is an input to it, not a trigger of it |
| OS-08 | Fraud scoring, fraud decisions and investigation case management | The fraud evaluation in SC-15 points to indicators only. A score, a probability, an automatic block or routing of a claim and any interface to an investigation unit are not part of this delivery |
| OS-09 | Payment, reserving and financial calculation | Not part of this delivery |
| OS-10 | Operational dashboards and management reporting | The application records the material from which quality can be measured. The reporting itself is a separate concern, and the generic reporting module that the application framework provides is not delivered as part of the AGENT |

### 4.3 Assumptions

| ID | Assumption | If it does not hold |
|---|---|---|
| AS-01 | The insurer's systems can hand over claim metadata, policy metadata and claim documents for a claim | There is no claim context to assess and the application has no content |
| AS-02 | The rule base is maintained by a business owner who is accountable for its correctness | Assessments are produced against an incomplete or outdated set of obligations |
| AS-03 | The insurance reference data of the pilot products is available and stable | Rule scoping is unreliable and rules are applied to the wrong claims |
| AS-04 | Adjusters have the authority and the time to inspect an assessment rather than accept it | The human in the loop becomes nominal and the regulatory position is weakened |
| AS-05 | An identity provider holds the users and their roles | Actions cannot be attributed and the audit trail is incomplete |
| AS-06 | Evaluation is voluntary and is not a precondition of handling a claim | The absence of an assessment would block claim handling, which is outside the purpose of the system |

### 4.4 Dependencies

| ID | Dependency | Owner |
|---|---|---|
| DP-01 | Handover interface for claim material | Insurer integration and POLYCONTEXT PROCESSOR |
| DP-02 | Document extraction service | KNOWLEDGE EXTRACTOR |
| DP-03 | Availability of the evaluation model behind the proxy | Model operations |
| DP-04 | Identity provider configuration of roles and users | Insurer identity management |
| DP-05 | Rule base content for the pilot products | Business owner of the rule base |
| DP-06 | Explanation capability and the analyst role | Protocol 5 and model governance |
| DP-07 | Observability platform for trace correlation | Platform operations |
| DP-08 | Confirmation that the fraud evaluation does not change the classification of the AGENT as decision support | Legal counsel |
| DP-09 | Fraud indicator rules for the pilot products and their review | Business owner of the rule base, with fraud prevention |

### 4.5 Delivery stages

The analysis describes the target behaviour as a whole. The delivery is staged so that the earlier stages are usable on their own.

| Stage | Content | Rationale |
|---|---|---|
| Stage 1 | SC-01 to SC-07 and SC-14 | An adjuster can inspect an assessment and its evidence. This is the minimum that demonstrates the human in the loop principle |
| Stage 2 | SC-08 and SC-13 | Feedback can be recorded and classified, which starts the quality signal |
| Stage 3 | SC-11 and SC-12 | The business takes over the rule base and the reference data from the delivery team |
| Stage 4 | SC-09 and SC-10 | The saved record and the explanation path close the audit and explanation obligations |
| Stage 5 | SC-15 | Delivered after the acceptance of the earlier stages and tested in its own scenario on synthetic claims, so that it does not disturb the acceptance of the assessment |

---

## 5. Stakeholders, actors and roles

### 5.1 Stakeholders

| Stakeholder | Interest | Influence on the analysis |
|---|---|---|
| Head of claims | Handling time, consistency and quality of assessment | Owns the objectives in 2.2 and the success measures in 2.5 |
| Claims adjuster | A usable working surface that does not add work | Owns the screen content requirements and the review sequence |
| Rule base owner | Correctness and completeness of the obligations applied | Owns the rule maintenance requirements and the reference data |
| Fraud prevention | Early sight of circumstances that deserve a closer look, without accusing an honest claimant | Owns the fraud indicator content in appendix E and the need to know principle AP-07 |
| Compliance and legal | Position of the system under the applicable regulation | Owns the constraints in 2.4 and the wording rules in chapter 12 |
| Data protection officer | Lawfulness and minimization of the data processed | Owns the data minimization requirements in chapter 14 |
| Internal audit | Reconstructability of a past assessment | Owns the traceability requirements in chapter 13 |
| Model governance | Quality of the model output over time | Owns the feedback classification and its statistical usability |
| IT operations | Operability, availability and supportability | Owns the non functional requirements in chapter 14 |
| Programme management | Delivery of the work package and its evidence | Owns the delivery staging in 4.5 |

### 5.2 Actors

| Actor | Type | Description |
|---|---|---|
| Claim Assessor | Human, primary | The claims adjuster. Inspects assessments, records feedback, triggers evaluation, raises explanation requests and decides the claim outside the application |
| Administrator | Human, primary | Maintains the rule base, the reference data and the feedback catalogue, including the fraud indicator rules, without seeing fraud results |
| Fraud Specialist | Human, primary | Starts a fraud evaluation of a claim version, reads its indicators, raises an explanation request on it where needed and decides outside the application what to verify next |
| Explainability Analyst | Human, primary | Takes up an explanation request, prepares the explanation outside the application and records its result |
| POLYCONTEXT PROCESSOR | System, primary | Assembles versions, selects rules, runs evaluations and serves everything the application displays |
| Insurer claim system | System, secondary | Supplies claim and policy metadata and claim documents. Receives the human decision, outside this application |
| Identity provider | System, secondary | Authenticates users and asserts their roles |
| Observability platform | System, secondary | Receives the traces that the displayed trace identifier refers to |

### 5.3 Roles and their boundaries

| Role | Code | Workspace | Primary activity | Boundary |
|---|---|---|---|---|
| Claim Assessor | `claimassessor` | Claim Records, claim detail, own explanation requests | Triage, reading the assessment, inspecting evidence and rules, recording feedback, triggering evaluation, raising an explanation request and collecting its result | Does not decide the claim in this application. Cannot change the status of an explanation request or write its result |
| Administrator | `admin` | Rules and Data Management | Maintenance of SBVR rules, reference data and the feedback catalogue | Cannot change items that originate in an integrated system. Holding the role does not by itself grant access to claim content. Maintains the fraud rules but does not see fraud results |
| Fraud Specialist | `fraudspecialist` | Claim Records, claim detail with the Fraud evaluation tab, own fraud requests in Explainability | Starting a fraud evaluation of the displayed version, reading its indicators and their reasoning, downloading the result as a JSON file, raising an explanation request on it and collecting its result | Does not decide the claim and does not trigger a standard evaluation, record feedback or save the assessment record. Raises explanation requests only on a fraud evaluation. Fraud results are shown to no other role, except to the Explainability Analyst for the fraud evaluation a request concerns, see AP-07 |
| Explainability Analyst | `explainanalyst` | Explainability, all requests | Takes up a request, prepares the explanation outside the application, attaches it and resolves the request | Works only on the explanation path. Reads claim context for that purpose and does not record feedback or trigger evaluation |

The Fraud Specialist was introduced on 10 December 2026 together with the fraud evaluation. The role is assigned in the identity provider like every other role, see AP-06, and the test environment carries the user `gnotheia.fraudspecialist`, which holds it.

### 5.4 Role to capability matrix

The matrix states what each role may do. R means read, W means create or change, and a blank means no access.

| Capability | Claim Assessor | Administrator | Explainability Analyst | Fraud Specialist |
|---|---|---|---|---|
| Claim record list and claim detail | R | R | R, limited to what a request concerns | R |
| Trigger an evaluation | W | W | | |
| Record HITL feedback | W | W | | |
| Read recorded HITL feedback | R | R | R | R |
| Save the assessment as a record (Save As) | R | R | | |
| Raise an explanation request | W | | | W, on a fraud evaluation only |
| Read explanation requests | R, own requests only | | R, all | R, own fraud requests only |
| Change the status of an explanation request, write the result, manage attachments | | | W | |
| Start a fraud evaluation | | | | W |
| Read the fraud evaluation | | | R, limited to what a request concerns | R |
| Download the fraud evaluation as a JSON file | | | | R |
| Maintain SBVR rules, fraud rules included | | W | | |
| Maintain insurance reference data, the rule set catalogue included | | W | | |
| Maintain the HITL reason catalogue | | W | | |
| Maintain users and roles | | W | | |

The saved assessment record is available to the Claim Assessor and the Administrator. The Fraud Specialist opens the claim detail but does not save the record, and the record never carries a fraud evaluation, see BR-75. Instead, the Fraud Specialist downloads the fraud result as a JSON file, see BR-88. Under AP-01 the service enforces this, so a role without the capability cannot obtain the record by calling the service directly. This replaces the decision of 20 October 2026, which had restricted the record to the Claim Assessor.

The fraud rows follow the decision of 10 December 2026. The Fraud Specialist is the only role that starts or reads a fraud evaluation. The Administrator maintains the fraud rules in Rules Management and the rule set catalogue in Reference Data, and does not see fraud results. For every other role the claim detail looks as it does without a fraud evaluation, see SR-50. The Administrator has no access to explanation requests, decided 10 December 2026, see OPEN-04. The Fraud Specialist may ask how the model reached a fraud verdict through an explanation request on the fraud evaluation. Such a fraud request is seen only by the Fraud Specialist who raised it and by the Explainability Analyst, see BR-86 and BR-87.

### 5.5 Access principles

| ID | Principle |
|---|---|
| AP-01 | Every capability MUST be enforced by the service layer. The interface MUST NOT be the only place a restriction holds |
| AP-02 | A capability a role does not hold MUST NOT be rendered. No disabled control and no empty space is left in its place |
| AP-03 | Holding an application role MUST NOT by itself grant access to claim content received from the insurer |
| AP-04 | A Claim Assessor and a Fraud Specialist MUST see only the explanation requests they raised themselves. The restriction MUST be applied where the data is served, not in the client |
| AP-05 | Every action that changes state MUST be attributable to an authenticated user and MUST be recorded with the time it happened |
| AP-06 | Roles are assigned in the identity provider. The application MUST NOT maintain its own parallel authorization scheme |
| AP-07 | A fraud evaluation and its result MUST be served only to the Fraud Specialist and, for the fraud evaluation an explanation request concerns, to the Explainability Analyst. The application MUST NOT disclose to any other role the result, the fact that a fraud evaluation exists or a request about it. The restriction MUST be applied where the data is served, not in the client |

---

## 6. Domain model

This chapter defines the information the application works with, in business terms. It is the reference for every later chapter. Attribute tables state what each concept has to carry and why, not how it is stored.

### 6.1 The three level model

The central decision of this analysis is that a claim, the state of its file and an assessment of that state are three different things and have to be modelled separately.

| Level | Concept | Statement |
|---|---|---|
| 1 | PolyContext | One insurance claim. It exists once and carries the attributes of the claim and of the policy as the source system supplies them |
| 2 | PolyContext version | The state of knowledge about that claim at one point in time. A new version is created when new documents arrive |
| 3 | Evaluation | One assessment of one version by the model. A version may be assessed several times |

Three rules follow from this and they hold everywhere in the application.

| ID | Rule |
|---|---|
| BR-01 | A new version is created by new documents, not by evaluation. Triggering an evaluation assesses the existing version and does not create a new one |
| BR-02 | Versions are cumulative. Evaluating version *n* takes into account all documents received from version 1 up to version *n*, not only the documents added most recently |
| BR-03 | A version may be evaluated more than once. Each evaluation carries its own context and its own outcome, and an earlier evaluation is never overwritten. The fraud evaluation is the exception, a version has at most one completed fraud evaluation, see BR-79 |

The reason for separating levels 2 and 3 is that the two change for different reasons. The version changes when the evidence changes. The evaluation changes when the rule base, the model configuration or the recorded feedback changes. Collapsing them would make it impossible to tell which of the two explains a different outcome.

### 6.2 Entity overview

| Entity | Purpose | Identified by |
|---|---|---|
| PolyContext | The claim envelope | The claim number from the source system |
| PolicyAttributes | Policy context applicable at the time of loss | Part of the PolyContext |
| ClaimAttributes | The claim as reported | Part of the PolyContext |
| PolyContext version | The state of the file at one point | A system generated version code |
| Document | One file attached to a version | A file identifier within the version |
| Document attributes | What the extraction derived from a document | Part of the document |
| Evaluation | One assessment of one version, or one fraud evaluation of it, see 6.17 | A system generated execution number |
| HITL note | One professional observation on an assessment | The evaluation it was recorded against |
| HITL reason | A classification code for an observation | A stable code |
| SBVR rule | One obligation expressed in rule form | A business identifier, with versions |
| Rule set | The set a rule belongs to, claim assessment or fraud indicators | A stable code |
| Prompt template | The instruction given to the model | A code with versions |
| Explanation request | A registered request for an explanation | A system generated request code |
| Reference data | The insurance vocabularies used to scope rules | A code per item |

### 6.3 PolyContext

One claim, one PolyContext. The entity exists so that the claim and policy attributes are held once and are not repeated in every version.

| Attribute | Business meaning | Required | Notes |
|---|---|---|---|
| Claim number | The identifier of the claim in the insurer's system | Yes | The identity of the record. It is supplied by the source system and is never generated here |
| Policy number | The policy the claim was raised against | Yes | Used to present the policy context and to scope the rules |
| Claim attributes | The claim as reported, see 6.4 | Yes | |
| Policy attributes | The policy context at the date of loss, see 6.5 | Yes | |
| Lifecycle state | Whether the claim envelope is active, closed or cancelled | Yes | Managed by the processor. The application presents it and does not drive it |

| ID | Rule |
|---|---|
| BR-04 | The application MUST NOT invent an identifier for a claim or for a claim context. The claim number supplied by the source system is the identity of the record |
| BR-05 | Claim and policy attributes are held once for the claim and are refreshed when the source system sends updated data. An evaluation additionally retains the complete input it was given, which is what an older assessment is reconstructed from |

The second rule resolves a conflict that would otherwise be unresolvable. The adjuster needs the current policy context when working a claim today, and the auditor needs the context that was actually used weeks ago. Holding the current values on the claim and the used values with the evaluation serves both.

### 6.4 Claim attributes

| Attribute | Business meaning |
|---|---|
| Claimant | The person or organization making the claim |
| Date of loss | When the loss occurred. Determines which policy conditions apply |
| Date reported | When the claim was notified |
| Loss event | The classified cause of the loss, for example weight of snow or ice |
| Loss summary | A short statement of what was damaged |
| Damage description | The description of the damage as reported |

### 6.5 Policy attributes

| Attribute | Business meaning |
|---|---|
| Product | The insurance product the policy belongs to |
| Status at the date of loss | Whether the policy was in force when the loss occurred |
| Coverage valid from, coverage valid to | The period for which cover applies |
| Coverages | The coverages the policy carries |
| Insured subjects | The subjects the policy covers, which is one of the inputs to rule selection |

### 6.6 PolyContext version

| Attribute | Business meaning | Required | Notes |
|---|---|---|---|
| Version code | The identity of the version | Yes | Generated by the system in a readable, year prefixed sequential form |
| Order | The position of the version within its claim, the first version of a claim being 1 | Yes | Generated. Shown after the code, for example PCV-26-00004808 · v11, see BR-70 |
| Claim number | The claim the version belongs to | Yes | |
| Policy number | The policy the claim was raised against | Yes | |
| Received | When the version was received by the system | Yes | |
| Subject | A short name under which the version was filed | Yes | Makes a version recognizable to a person, who otherwise sees only codes |
| Source channel | How the material arrived | Yes | |
| Channel reference | The identifier of the material in the originating channel | No | Needed to trace a version back to the handover that created it |
| Evaluation type | Which processing path produced the version | Yes | |
| Documents | The documents available in this version | Yes | Cumulative, see BR-02 |
| Processing state | Where the version stands in its lifecycle, see 7.10 | Yes | |
| Evaluation status | The outcome of the most recent evaluation of the version | No | Empty until the version has been evaluated. A fraud evaluation does not set it, see BR-83 |

| ID | Rule |
|---|---|
| BR-06 | A version is identified by a readable code. The application MUST present that code rather than an internal key, because a person has to be able to quote it in a conversation or a support request |
| BR-07 | The documents of a version are the documents as received. Extracts derived from them for evaluation purposes MUST NOT be presented as documents of the claim |

### 6.7 Document

| Attribute | Business meaning |
|---|---|
| File name | The name under which the document was filed |
| Content type | The format of the document |
| Size | The size of the file |
| Filed on | When the document was attached to the version |
| Primary | Whether the document is the principal document of the version |
| Extracted attributes | What the extraction derived from the document, for example the capture time and the geolocation of a photograph |
| Trimming note | Whether the document was reduced for processing and to what extent |

| ID | Rule |
|---|---|
| BR-08 | Where an extraction derived attributes from a document, the application MUST present them with the document. The capture time and location of a photograph are evidence in their own right and an adjuster has to be able to see them without leaving the claim |
| BR-09 | Where a document was reduced before processing, the application MUST say so. An assessment made on part of a document is not the same as an assessment made on all of it |

### 6.8 Evaluation

The evaluation is the record of one assessment. It is the most important entity in the model for audit purposes, because it is the only place where the inputs, the conditions and the outcome of an assessment are held together.

| Attribute | Business meaning | Why it is needed |
|---|---|---|
| Execution number | The identity of the run | Quoted in support and audit |
| Evaluation type | Standard, simple, human in the loop or fraud | Keeps a fraud evaluation apart from the assessment in storage, presentation and telemetry |
| Version | The version that was assessed | Binds the assessment to the evidence it was made on |
| Started, duration | When the run happened and how long it took | Operational and audit |
| Prompt | The instruction that was given to the model | Reconstruction of the assessment |
| Submitted input | The complete claim context that was submitted | Reconstruction of the assessment |
| Response | What the model returned | Reconstruction of the assessment |
| Applied rules log | Which rules were selected and applied | The only record of what the assessment actually covered |
| Inference environment | The conditions the run was produced under, see 6.9 | Explains a difference between two runs of the same version |
| Validation differences | Where the returned input differs from the submitted input | Signals an assessment produced with reservations, see BR-11 |
| Rework count | How many times the run was repeated | Operational quality |
| Evaluation status | Whether the run succeeded, succeeded with warnings or failed | Presentation and monitoring |
| Error | What went wrong where the run failed | Support |
| Summary of findings | The recommendation in readable form, see 6.10 | What the adjuster reads |
| HITL note | The observation submitted with this run, where there was one | Binds a human observation to the run it responded to |

| ID | Rule |
|---|---|
| BR-10 | Every evaluation MUST retain the model, the rule set, the prompt template, the trace identifier and the inference environment with which it ran. These values MUST be recorded with the evaluation and MUST NOT be read from current configuration when an assessment is displayed |
| BR-11 | The claim, the policy and the documents are submitted to the model as facts it must not change, correct or extend. Where what the model returns differs from what was submitted, the difference MUST be recorded and the assessment MUST be presented as produced with reservations |

BR-10 has the widest effect in this chapter. Without it, an assessment made in June would be described in October by the configuration current in October. The assessment could not be reconstructed and the audit trail would lose its value.

A fraud evaluation is an evaluation of the type fraud. It carries every attribute in the table above and is described in 6.17.

### 6.9 Inference environment

The inference environment is the set of conditions under which an assessment was produced. It is recorded with the evaluation and is presented on request. Two uses justify it. An adjuster needs to know whether the assessment in front of them was produced under sound conditions. An auditor needs to be able to attribute a difference between two assessments of the same evidence to a change in the conditions rather than to the evidence.

At business level the environment has to answer six questions.

| Question | What answers it |
|---|---|
| Which model answered | The name of the model and the exact identifier of the served variant |
| How is it deployed | Whether the model runs on the insurer's premises or elsewhere, and under what provider |
| Is the run repeatable | Whether re running the same assessment would be expected to give the same result |
| Did the whole input fit | Whether the claim context fitted into the context window of the model |
| Was the answer cut off | Whether the response reached the output limit |
| How did the run end | Whether it completed, how long it took, whether it was retried and whether it passed the immutability check |

| ID | Rule |
|---|---|
| BR-12 | The environment MUST be presented at two levels. The first states in plain language what the environment means for the assessment on screen. The second sets out the recorded values for audit and support |
| BR-13 | Where a recorded value and the conditions of the run do not agree, the presentation MUST say so. A requested output limit above what the model can return, a parameter that departs from the backend default and a capability the model offers but the pipeline does not use are all cases that an assessment may later have to be read against |
| BR-14 | Credentials, tokens and authorization headers MUST NOT be recorded in the environment and MUST NOT be presented anywhere in the application |
| BR-15 | The deployment address of the model MUST be presented only at the audit level and MUST NOT be carried into any document that leaves the application |

### 6.10 Summary of findings

The readable result of an evaluation consists of the rules summary and three parts of text.

| Part | Content |
|---|---|
| Rules summary | How many rules were evaluated and how many passed, failed or remained unresolved |
| Summary | What the evaluation established, by area of the assessment |
| Missing information | What the evaluation could not resolve and what would be needed to resolve it |
| Recommendations | The specific actions the adjuster may consider |

| ID | Rule |
|---|---|
| BR-16 | The result MUST NOT carry a single summarising verdict, a score or a status badge. The conclusion is drawn by the claims handler from the material presented and is not stated for them by the interface |

BR-16 follows from the regulatory position in 2.4. A single overall verdict invites acceptance without inspection, and the human in the loop would become a formality.

### 6.11 Rule verdicts

Each rule evaluated against a claim context receives one of three verdicts. The definitions are fixed once for the whole ecosystem and are used identically by every component that produces, evaluates or trains on a rule outcome, so that a verdict means the same thing in the application, in the generated datasets and in the evaluation reports.

| Verdict | Definition |
|---|---|
| Passed | The evidence in the claim context demonstrates that the condition of the rule is satisfied |
| Failed | The evidence demonstrates that the condition of the rule is violated |
| Unresolvable | Neither conclusion can be reached without assuming something the file does not state |

Unresolvable is set in exactly four situations.

1. The context holds no evidence relevant to the subjects or the conditions of the rule.
2. Information is present but is ambiguous or incomplete, so a definite conclusion would require an assumption.
3. More information than was provided would be needed to decide with confidence.
4. The rule is satisfied only vacuously, because the subject it applies to does not occur in the claim at all.

| ID | Rule |
|---|---|
| BR-17 | Unresolvable is a statement about the file and not about the claim. It MUST NOT be presented as a weaker form of failure, and the interface MUST NOT aggregate it with failed into a single negative count |
| BR-18 | The Missing information part of the result MUST be derived from the unresolved rules. Naming what is missing is the business value of the verdict |

In a real evaluation unresolvable is the most frequent outcome, and this is expected rather than a defect. A claim file is assembled over time and most obligations cannot be settled from the material available at first notification.

### 6.12 SBVR rule

A rule is one obligation expressed in a human readable form that a model can evaluate and a person can check. The rule base is business content and is owned by the business.

| Attribute | Business meaning | Required |
|---|---|---|
| Rule code | The identity of the rule version | Generated |
| Business identifier | The identity of the rule across all its versions | Yes |
| Rule text | The formal statement of the obligation | Yes |
| Source document | The document the rule was extracted from | Yes |
| Rule set | The set the rule belongs to, Claim assessment or Fraud indicators. It decides which kind of evaluation selects the rule, see BR-81 | Yes |
| Order | The order of evaluation. It is derived from the gate by the application and is not entered | Derived |
| Gate | The point in claim handling at which the rule is evaluated | No |
| Product | The product the rule is scoped to | No |
| Coverage | The coverage the rule is scoped to | No |
| Insured subject | The insured subject the rule concerns | No |
| Risk group | The risk group the rule belongs to. It groups rules for the administrator and is not used in rule selection | No |
| Risk | The specific risk the rule addresses | No |
| Business valid from, business valid to | The period in which the rule version is in force | No |
| Workflow state | Whether the version is active, historical or deactivated | Yes |
| Deactivation reason | Why the rule was withdrawn, stated when it is deactivated | For a deactivated rule |

| ID | Rule |
|---|---|
| BR-19 | Each scoping attribute carries at most one value and none of them is mandatory. A rule left unscoped is a general rule and is applied in every evaluation |
| BR-20 | An active rule is edited directly, but every saved change creates a new version and moves the previous version to history. The previous version is retained, so that an assessment made in the past can be read against the rules that were in force when it ran |
| BR-21 | Only one active version of a rule may exist at a time. A rule is identified across its versions by its business identifier |
| BR-22 | The rule set used by an evaluation MUST be recorded with that evaluation |
| BR-68 | A rule is never deleted. A rule that no longer applies is deactivated, and the administrator states the reason, which is retained with the rule. Deactivation is final, the rule is no longer selected for evaluations and remains readable. Its business identifier may later be used by a new rule |
| BR-64 | The scoping attributes are independent of one another. Any combination of values may be chosen on a rule, and no value restricts the values offered in another attribute. Only product, coverage, insured subject and risk are matched against the claim |
| BR-71 | Every rule belongs to exactly one rule set, and a new rule belongs to Claim assessment unless the administrator chooses otherwise. A rule without a rule set MUST NOT be saved. Changing the rule set of a rule is an edit and creates a new version, see BR-20 |

### 6.13 HITL note and HITL reason

| Attribute of a note | Business meaning |
|---|---|
| Text | The observation as the handler wrote it |
| Reasons | One to three classification codes from the catalogue |
| Recorded by, recorded on | Who wrote it and when |
| Evaluation | The assessment the observation responds to |

| Attribute of a reason | Business meaning |
|---|---|
| Code | The stable identity of the reason, which recorded feedback refers to |
| Group | The part of the system the reason concerns |
| Label and help text | What the handler sees |
| State | Whether the reason is offered to handlers |

| ID | Rule |
|---|---|
| BR-23 | An observation MUST carry between one and three reasons. A free text observation alone does not indicate where the system underperformed |
| BR-24 | The stored value is the reason code and not its label, so that statistics remain stable when wording is revised |
| BR-25 | A reason is never deleted, only deactivated. Historical feedback refers to it and the audit record is not rewritten retrospectively |
| BR-26 | The code of a reason is fixed once the reason is created |
| BR-27 | Reasons MUST NOT be pre selected and the catalogue MUST NOT be filtered by the content of the claim. Feedback is most valuable where the system failed to notice something |

### 6.14 Explanation request

| Attribute | Business meaning |
|---|---|
| Request code | The identity of the request |
| Evaluation | The run the question concerns |
| Request text | What the requester needs explained, as they wrote it |
| Raised by, raised on | Attribution of the question |
| Type | Whether the request concerns an assessment or a fraud evaluation. It follows from the evaluation the request is bound to and is not chosen |
| State | Where the request stands in its lifecycle |
| Result comment | What the analyst established |
| Attachments | The explanation itself, as one or more documents |
| Cancellation reason | Why the request was cancelled, as the analyst stated it |
| Resolved by, resolved on | Who completed or cancelled the request and when |

| ID | Rule |
|---|---|
| BR-28 | A request MUST be bound to one specific evaluation and not to a version. A version may have been evaluated several times and each run calls for its own explanation |
| BR-29 | A request MUST NOT be created without a stated question. An explanation that does not answer a stated question is of little use |
| BR-30 | The question MUST be immutable once submitted, including for the analyst. It is the statement of what was asked and the answer is judged against it |
| BR-31 | A request MUST NOT be completed without a saved result comment and at least one attached document. Once completed, the comment and the attachments MUST be immutable |
| BR-66 | A request MUST NOT be cancelled without a stated reason. The reason MUST be immutable once the request is cancelled and MUST be presented to the requester |
| BR-67 | The result comment and the attachments MAY be saved repeatedly while the request is in progress. They MUST NOT be changed in any other state, and they MUST be presented to the requester only once the request is completed. The restriction is enforced by the service, not only by the screen |
| BR-86 | An explanation request bound to a fraud evaluation is a fraud request. It MUST be raised only by the Fraud Specialist and MUST carry the type Fraud in the request list and in the request detail |
| BR-87 | A fraud request MUST be served only to the Fraud Specialist who raised it and to the Explainability Analyst. It MUST NOT be shown or counted for any other role, including in the number of requests in the claim header |

Apart from its type and its audience, a fraud request follows the same lifecycle and the same rules as any other request. The Explainability Analyst takes it up, prepares the explanation outside the application and attaches it, and the Fraud Specialist collects the result.

### 6.15 Reference data

The reference data are the controlled vocabularies that scope rules to claim contexts. Keeping them correct is a precondition of correct rule selection, because a wrong value causes rules to be omitted from or wrongly included in an evaluation.

| Catalogue | Content |
|---|---|
| Product | The insurance products in scope |
| Coverage | The coverage types |
| Insured subject | The insured entities and objects |
| Risk group | Groups by which rules are organised, such as fire or water |
| Risk | The specific risks a rule may address |
| Rule set | The sets a rule may belong to, being claim assessment and fraud indicators |
| Rule gate | The points in claim handling at which a rule is evaluated |
| Source document | The documents from which rules were extracted |
| Source channel | How claim material reached the system |
| Evaluation type | Which processing path produced a version |
| Evaluation status | The outcome category of an evaluation |
| HITL reason group | The groups of the feedback catalogue |

| ID | Rule |
|---|---|
| BR-32 | The catalogues product, coverage, insured subject, risk group and risk are independent tags. Each item carries a code, a name and a Disabled flag, and is not linked to items of another catalogue. The structure of products, coverages, insured subjects and risks is expressed by the combination chosen on each rule, so that any product structure can be represented |
| BR-33 | Items synchronized from an integrated system MUST be read only. They originate in the insurer's product configuration and are maintained there |
| BR-69 | A reference data item is never deleted and its code never changes. Its name may be corrected, and it may be disabled and enabled again. A disabled item is not offered when a rule is defined or edited, but a rule that already carries it keeps it and is selected exactly as before |
| BR-65 | The rule gate and the source document are fixed lists. They are offered on the rule but are not maintained in Reference Data. Product, coverage, insured subject, risk group, risk and rule set are the catalogues the administrator maintains. The rule set is not a scoping attribute and is not matched against the claim |

### 6.16 Identifiers

| Concept | Form | Rationale |
|---|---|---|
| Claim | The claim number of the source system | The system does not invent claim identifiers |
| Version | A readable, year prefixed sequential code | Quotable by a person |
| Evaluation | A sequential execution number | Quotable by a person |
| Rule version | A sequential rule code | Quotable by a person |
| Explanation request | A sequential request code | Quotable by a person |
| Trace | The identifier of the processing run in the observability platform | Ties a displayed assessment to its log |

| ID | Rule |
|---|---|
| BR-34 | Every identifier the application presents MUST be copyable by the user, because the first thing a person does with one is paste it into a support request |
| BR-70 | Wherever a version is presented, it MUST be shown by its code followed by its order within the claim, for example PCV-26-00004808 · v11. The code is the identifier and is copyable. The order alone identifies nothing outside its claim and MUST NOT be presented in place of the code |

### 6.17 Fraud evaluation

A fraud evaluation is a second, separate evaluation of the same version against the rules of the rule set Fraud indicators. It is started by hand by the Fraud Specialist, and its result is shown in its own tab of the claim detail, next to the assessment. It exists to point a person to circumstances that deserve a closer look. A fraud indicator is not a finding of fraud.

| Aspect | Fraud evaluation |
|---|---|
| Evaluation type | `fraud`, next to standard, simple and human in the loop |
| Rules | Only active rules of the rule set Fraud indicators, selected by the same matching as every other rule, see BR-81 |
| Input | The claim, the policy, the documents of the version with their extracted content and the selected fraud rules. No result of a standard evaluation and no HITL note, see BR-85 |
| Prompt template | Its own template for the activity fraud, per product |
| Response | The same structure as the standard evaluation: a verdict and reasoning per rule, a summary, missing information and recommendations |
| Record | Its own evaluation record with every attribute in 6.8 |
| Effect on the version | None. The processing state and the evaluation status of the version do not change, see BR-83 |
| Frequency | At most one completed fraud evaluation per version. It can be run again only after a failed run, see BR-79 |
| Who | Started and read only by the Fraud Specialist, see AP-07. An explanation of a fraud verdict is asked for through a fraud request, see BR-86 |

The verdicts keep their names and definitions from 6.11, so that the screen and the data stay uniform. Every fraud rule is written so that Failed means the indicator is present.

| Verdict | Meaning for a fraud rule |
|---|---|
| Passed | The indicator is not present |
| Failed | The indicator is present and deserves attention |
| Unresolvable | The file does not yet allow the indicator to be checked |

A run of a fraud evaluation ends in one of three statuses, which are the statuses of every evaluation.

| Status | Meaning |
|---|---|
| Completed | The response is complete and its copy of the input matches what was submitted |
| Completed with warnings | The result is stored and shown with reservations, see BR-11. The model changed its copy of the claim, the policy or the documents, changed the text of a rule, returned a rule it was not given, left a rule out, or left a verdict or its reasoning empty |
| Failed | The model did not answer or its answer could not be read. No result is shown and the run can be started again |

The input is kept as it was submitted and the response never replaces it. The claim, the policy and the documents shown next to the fraud result come from the version, and the counts are computed by the processor from the rule verdicts rather than taken from the model.

**Download.** The fraud result does not go into the saved assessment record. The Fraud Specialist can instead download a completed fraud evaluation, with or without warnings, as a JSON file with Download in the fraud evaluation context. The file holds the fraud evaluation record in the structure in which it is stored: the identification of the run and of the version, the evaluation type, the status, who started the run and when, its duration, the model and its inference environment without the deployment address, the prompt template, the rule set, the applied rules, the validation differences, the summary with the counts, the missing information and the recommendations, and every fraud rule with its verdict and reasoning. It leaves out the submitted input, being the claim, the policy and the documents of the version, and the prompt. It carries the fixed fraud notice and the permanent notice. The name of the file states what it holds and which run it comes from, for example `fraud_260000021_PCV-26-00007309_FE7711_20261210-0930.json`, where the time is the time of the download.

| ID | Rule |
|---|---|
| BR-72 | The result of a fraud evaluation, being its rule verdicts, counts, summary, missing information and recommendations, MUST be stored only on its own evaluation record and shown only in the Fraud evaluation tab. It MUST NOT be merged into, appended to or shown with a standard evaluation, and no part of a standard evaluation may appear in the fraud result |
| BR-73 | A fraud evaluation MUST NOT carry a score, a probability or an overall verdict, and the interface MUST NOT derive one. BR-16 applies |
| BR-74 | The Fraud evaluation tab MUST always show the fixed notice in WR-11 above the result |
| BR-75 | The result of a fraud evaluation MUST NOT be included in the saved assessment record or in any other output that leaves the application. Two exceptions apply. The explanation prepared for a fraud request, see BR-86, is attached only to that request and carries the fixed notice in WR-11 alongside the permanent notice. The download in BR-88 is available only to the Fraud Specialist and carries both notices as well |
| BR-76 | A marker derived from a fraud evaluation MUST NOT appear in the claim record list, the search results or the claim header |
| BR-77 | A fraud rule MUST NOT raise an indicator on a protected characteristic or a proxy for one, such as name, nationality, language, address area or contact channel |
| BR-78 | Every fraud evaluation MUST retain its model, rule set, prompt template, trace identifier and inference environment, as BR-10 requires for every evaluation |
| BR-79 | A version MUST NOT have more than one completed fraud evaluation. A fraud evaluation of a version MAY be started only when the version has none or its last run failed. A failed run is kept with its error and trace identifier |
| BR-80 | The input of a fraud evaluation MUST be stored as it was submitted to the model and MUST NOT be replaced or changed by the response. A difference between the input and the copy in the response, or an incomplete response, MUST end the run as completed with warnings |
| BR-88 | A completed fraud evaluation MAY be downloaded as a JSON file only by the Fraud Specialist. The file MUST hold the fraud evaluation record in the structure in which it is stored, without the submitted input, the prompt, credentials and the deployment address, and MUST carry the fixed notice in WR-11 and the permanent notice in WR-01. It MUST be named `fraud_<claim number>_<version code>_FE<execution number>_<yyyyMMdd-HHmm>.json` |

BR-72 and AP-07 together keep the two concepts apart. The assessment answers whether the claim meets the obligations of claim handling. The fraud evaluation answers whether the file shows circumstances that deserve a closer look. Mixing them would put an indicator among the claim handling findings and into the saved record, which the need to know principle forbids.

---

## 7. Business processes

### 7.1 Process landscape

| ID | Process | Trigger | Primary actor | Outcome |
|---|---|---|---|---|
| P1 | Intake and version creation | Claim material is handed over by the insurer | POLYCONTEXT PROCESSOR | A version ready to be evaluated |
| P2 | Rule selection | An evaluation is started | POLYCONTEXT PROCESSOR | The set of rules applicable to the claim |
| P3 | Evaluation | A version is evaluated | POLYCONTEXT PROCESSOR | An assessment bound to the version |
| P4 | Human review | An adjuster opens an evaluated claim | Claim Assessor | An inspected assessment and a decision taken outside the application |
| P5 | Feedback and re evaluation | An adjuster records an observation | Claim Assessor | A classified observation and a further evaluation of the same version |
| P6 | Explanation request | A question is raised about how the model reached a result | Claim Assessor, Fraud Specialist, Explainability Analyst | A registered question and an attached explanation |
| P7 | Rule and reference data maintenance | The business changes an obligation or a vocabulary | Administrator | A new active rule version or an updated catalogue |
| P8 | Fraud evaluation | The Fraud Specialist decides that a claim version deserves the check | Fraud Specialist, POLYCONTEXT PROCESSOR | A fraud evaluation bound to the version and shown only to the Fraud Specialist |

P1, P2 and P3 run in the processor and are described here only as far as the AGENT depends on them. P4 to P8 are the processes the application implements. P8 relies on P2 and P3 for the selection and the run.

### 7.2 P1, intake and version creation

The application does not create claim records of its own. It is integrated with the insurer's core claim handling system, which supplies the metadata of the claim and of the policy together with the documents filed for that claim. The documents pass through the KNOWLEDGE EXTRACTOR, which converts files of mixed format into text and metadata usable for evaluation. The POLYCONTEXT PROCESSOR assembles the result into a version together with the rules applicable to the claim.

| Step | Actor | Description |
|---|---|---|
| 1 | Insurer system | Hands over claim metadata, policy metadata and the documents filed for the claim |
| 2 | Processor | Creates a version in the received state and registers the documents against it |
| 3 | Processor and extractor | Converts the documents into text and metadata |
| 4 | Processor | Marks the version ready to evaluate |

| ID | Rule |
|---|---|
| BR-35 | A version is created when new material arrives for a claim, because that is the point at which the material being assessed changes |
| BR-36 | Where the first handover for a claim arrives, the claim envelope is created with it. Later handovers carry claim and policy metadata only if those changed |
| BR-37 | A version MUST be placed in quarantine rather than silently dropped when any of its documents cannot be extracted, and MUST remain visible as such |

### 7.3 P2, rule selection

Rule selection determines what the assessment covers. It is therefore a business process and not a technical detail, and it is specified here rather than left to implementation.

The claim context carries the product of the policy, the coverages the policy holds, the insured subjects it covers and the risks. The rule base carries the same attributes on each rule as scoping. Selection matches the two.

| ID | Rule |
|---|---|
| BR-38 | A rule is selected when every scoping attribute it carries matches the claim context. An attribute the rule does not carry does not restrict the selection |
| BR-39 | Where the claim context states both a set of covered subjects and a set of damaged subjects, selection MUST use the intersection of the two and not their union. A rule about a subject that is covered but was not damaged does not belong to the assessment, and neither does a rule about a subject that was damaged but is not covered |
| BR-40 | The same rule MUST NOT enter the selection more than once, whatever the number of coverages or subjects that match it. A duplicate inflates the rule count and makes the summary misleading |
| BR-41 | Only the active version of a rule, valid on the date used for the assessment, is selected |
| BR-42 | The selected set MUST be recorded with the evaluation. Without that record it cannot be established afterwards what the assessment actually covered |
| BR-81 | The standard and the simple evaluation MUST select only rules of the rule set Claim assessment. The fraud evaluation MUST select only rules of the rule set Fraud indicators. Within each set the selection follows BR-38 to BR-42 |

Of the selection rules, BR-39 carries the most business risk. A union produces a larger rule set that still looks plausible, and most of it ends unresolvable because it concerns subjects that are not part of the claim. This changes every count the adjuster sees.

BR-81 keeps fraud rules out of the assessment. It has to be in force from the day the first fraud rule is saved. Otherwise that rule would enter every standard evaluation and its verdict would appear among the claim handling findings.

### 7.4 P3, evaluation

| Step | Actor | Description |
|---|---|---|
| 1 | Processor | Assembles the input, consisting of the claim, the policy, the documents of the version and the selected rules |
| 2 | Processor | Adds the prompt template applicable to the product and the activity |
| 3 | Processor | Adds the most recent observation recorded on the version, where there is one, see BR-44 |
| 4 | Model | Evaluates each rule against the context and returns the verdicts, the reasoning and the readable summary |
| 5 | Processor | Checks that the immutable parts of the input came back unchanged, see BR-11 |
| 6 | Processor | Records the evaluation with its input, its output, its applied rules and its environment |

| ID | Rule |
|---|---|
| BR-43 | Evaluation is voluntary. A version that has not been evaluated MUST remain visible and workable, and the absence of an assessment MUST NOT block claim handling |
| BR-44 | Exactly one observation reaches the model at a time, which is the most recent observation recorded on the version being evaluated, or none at all |
| BR-45 | A failed evaluation MUST be visible as a failed evaluation. It MUST NOT be presented as an assessment and MUST NOT silently leave the previous assessment on screen as if it were current |

The reason for BR-44 is the following. An accumulating list of remarks would send the model instructions that have already been addressed alongside ones that have not, and a change in the result could not be attributed to a particular observation. A single, current instruction keeps the feedback loop traceable.

### 7.5 P4, human review

This is the core process of the application and the point at which the human in the loop principle is realized.

| Step | Actor | Description |
|---|---|---|
| 1 | Claim Assessor | Opens the claim from the record list or finds it by direct search |
| 2 | Claim Assessor | Reads the assessment, starting with the rules summary and then the findings, the missing information and the recommendations |
| 3 | Claim Assessor | Checks the provenance of the assessment and, where it matters, the conditions it was produced under |
| 4 | Claim Assessor | Inspects the evidence, which means the documents of the version and, rule by rule, the verdict and the reasoning behind it |
| 5 | Claim Assessor | Compares the version on screen against earlier versions of the claim and against earlier evaluations of the same version |
| 6 | Claim Assessor | Records an observation where the assessment was wrong or incomplete, see P5 |
| 7 | Claim Assessor | Saves the assessment as a record for the claim file where such a record is needed |
| 8 | Claim Assessor | Decides the claim and records the decision in the insurer's claim system, outside this application |

Steps 5 to 7 are optional and the order of steps 2 to 4 is left to the adjuster. Step 8 is fixed.

| ID | Rule |
|---|---|
| BR-46 | No step inside the application ends in an automated outcome. The application MUST NOT advance a claim, close it or mark it decided |
| BR-47 | The adjuster MUST be able to reach the evidence behind any statement in the assessment without leaving the claim |
| BR-48 | The application MUST make it unambiguous at all times which version and which evaluation is on screen |

BR-48 protects against a frequent mistake. A claim may have a dozen versions and a version several evaluations. An adjuster who misreads which one is displayed draws a conclusion from the wrong evidence, and only the application can prevent that.

### 7.6 P5, feedback and re evaluation

Feedback is voluntary, and where it is given it is classified.

| Step | Actor | Description |
|---|---|---|
| 1 | Claim Assessor | Writes the observation |
| 2 | Claim Assessor | Selects one to three reasons from the catalogue, grouped by the part of the system the observation concerns |
| 3 | Claim Assessor | Confirms, in the knowledge that confirming also starts an evaluation |
| 4 | Processor | Records the observation against the current evaluation of the version |
| 5 | Processor | Starts a further evaluation of the same version with the observation included in the input |
| 6 | Claim Assessor | Reads the new assessment and compares it with the previous one |

| ID | Rule |
|---|---|
| BR-49 | Recording an observation starts an evaluation of the version with the observation included. The action MUST be labelled so that this consequence is evident before it is taken |
| BR-50 | An observation is stored with the version and the evaluation it responds to and with the wording of the recommendation it concerns. Without the wording it cannot later be established what the handler was objecting to |
| BR-51 | Observations do not carry forward to a new version. Where a point is still relevant, it is carried forward by copying an earlier observation into a new one |
| BR-52 | All observations remain visible in the claim detail. The restriction in BR-44 concerns only what is submitted to the model |
| BR-53 | Recording feedback is separate from a claim decision and from claim closure, and MUST NOT be presented as either |

The classification exists because a free text observation alone does not indicate where the system underperformed. Grouping the reasons by the part of the pipeline they concern allows feedback to be routed to document extraction, to the rule repository, to source system integration or to model output, and makes the volume of each failure mode measurable over time.

### 7.7 P6, explanation request

The application records and tracks explanation requests. It does not produce explanations. The explanation is prepared by the analyst outside the system, using the trace identifier and the run details the request carries, and is then attached to the request.

| Step | Actor | Description |
|---|---|---|
| 1 | Claim Assessor, or the Fraud Specialist for a fraud evaluation | Raises a request for the evaluation currently displayed and states what needs explaining |
| 2 | Application | Registers the request, confirms it and offers a direct link to it |
| 3 | Explainability Analyst | Takes the request up, which moves it to in progress |
| 4 | Explainability Analyst | Prepares the explanation outside the application |
| 5 | Explainability Analyst | Records a comment on the result and attaches the explanation as one or more documents |
| 6 | Explainability Analyst | Completes the request, or cancels it with a stated reason where no explanation will be produced |
| 7 | Requester | Reads the comment and downloads the attachments |

| ID | Rule |
|---|---|
| BR-54 | Status is changed only through the transition available at the current step, which is start, complete or cancel. A state MUST NOT be selectable from a list |
| BR-55 | Only the Explainability Analyst may change a status, write the result comment or manage attachments. The application MUST NOT advance a request on its own |
| BR-56 | Every status change is retained with its author and the time it happened |
| BR-57 | Attachments MUST be served in isolation from the application session, and the accepted formats MUST exclude any format that executes in the browser |

The application keeps the whole chain: a question asked by a named person at a known time, bound to one specific evaluation, answered by a named analyst, with the evidence attached and retained.

### 7.8 P7, rule and reference data maintenance

| Step | Actor | Description |
|---|---|---|
| 1 | Administrator | Finds the rule, or starts a new one |
| 2 | Administrator | Creates a new rule. It is the active version as soon as it is saved |
| 3 | Administrator | Edits an active rule directly when it needs to change. Each save creates a new active version and moves the previous one to history |
| 4 | Administrator | Deactivates a rule that no longer applies and states the reason. Deactivation is final |

| ID | Rule |
|---|---|
| BR-58 | An active version may be edited. A historical or deactivated version may not |
| BR-59 | Saving a change to an active version MUST move the previous active version to history rather than leave two active |
| BR-60 | Superseded active versions are retained as history |
| BR-61 | Every change to the rule base and to the feedback catalogue MUST be logged with the author, the time, the field and the value before and after |

### 7.9 P8, fraud evaluation

| Step | Actor | Description |
|---|---|---|
| 1 | Fraud Specialist | Opens the claim and the version to be checked and starts a fraud evaluation |
| 2 | Processor | Checks that the version is ready to evaluate or evaluated, that no fraud evaluation of it is running or completed, and that at least one fraud rule applies |
| 3 | Processor | Selects the active rules of the rule set Fraud indicators that match the claim, see BR-81 |
| 4 | Processor | Assembles the input from the claim, the policy, the documents of the version and the selected fraud rules, and adds the fraud prompt template for the product |
| 5 | Model | Evaluates each fraud rule and returns the verdicts, the reasoning, the summary, the missing information and the recommendations |
| 6 | Processor | Checks that the immutable parts of the input came back unchanged, see BR-11 and BR-80 |
| 7 | Processor | Records the fraud evaluation with its input, output, applied rules, environment and trace identifier |
| 8 | Fraud Specialist | Reads the indicators and decides outside the application what to verify next |

| ID | Rule |
|---|---|
| BR-82 | A fraud evaluation MUST be started only by an explicit action of the Fraud Specialist. Nothing in the application starts it automatically, neither on intake nor after a standard evaluation |
| BR-83 | A fraud evaluation MUST NOT change the processing state or the evaluation status of the version and MUST NOT block a standard evaluation. A standard and a fraud evaluation of the same version may run at the same time |
| BR-84 | Where no active fraud rule applies to the version, a fraud evaluation MUST NOT be started and the user MUST be told why |
| BR-85 | The fraud evaluation MUST NOT receive the result of a standard evaluation or a HITL note |

The reason for BR-85 is that a model shown a positive assessment first tends to find no indicators. The two evaluations therefore run on the same evidence and neither sees the result of the other.

The fraud prompt template instructs the model to evaluate each indicator only on the evidence in the file, to write its reasoning in neutral and factual language that does not accuse the claimant, to name in the missing information which document would allow an unresolved indicator to be checked, and to write recommendations as verification steps rather than conclusions. The resulting wording rules are in 12.6.

HITL feedback is not recorded on a fraud evaluation. Human oversight is kept nonetheless, because the run starts only on request, decides nothing and carries no score, and the decision about the claim stays with people outside the application. Where the Fraud Specialist needs to know how the model reached a fraud verdict, they raise an explanation request on the fraud evaluation, see P6 and BR-86.

### 7.10 State models

**Claim envelope**

| State | Meaning | Transitions out |
|---|---|---|
| Active | The claim is being worked | Close, cancel |
| Closed | The claim is finished | Reactivate |
| Cancelled | The claim was withdrawn | Reactivate |

**Claim version**

| State | Meaning | Transitions out |
|---|---|---|
| Received | Material has arrived and is queued | Start extraction, quarantine |
| Extracting | Documents are being converted | Complete extraction, quarantine |
| Ready to evaluate | The version can be assessed | Evaluate |
| Executing claim rules | An evaluation is running | Complete |
| Evaluated | An assessment exists | Evaluate again, record an observation and evaluate |
| Quarantine | The version could not be processed | None automatic |

**Fraud evaluation run**

| State | Meaning | Transitions out |
|---|---|---|
| Running | The fraud evaluation is being produced | Complete, complete with warnings, fail |
| Completed | A result exists and matches the submitted input | None. A new fraud evaluation comes with a new version |
| Completed with warnings | A result exists and is presented with reservations | None |
| Failed | No result was produced | Run again |

**Rule version**

| State | Meaning | Transitions out |
|---|---|---|
| Active | The version in force | Edit, deactivate |
| History | A superseded active version | None |
| Deactivated | A rule withdrawn from use. Final | None |

**Explanation request**

| State | Meaning | Transitions out |
|---|---|---|
| Initial | Registered and waiting | Start, cancel |
| In progress | Taken up by an analyst | Complete, cancel |
| Completed | Answered with an attached result | None |
| Cancelled | Closed without an explanation | None |

| ID | Rule |
|---|---|
| BR-62 | Every state a user can see MUST be named in business language. An internal state code MUST NOT be presented as a status |
| BR-63 | A state that a user cannot act on MUST NOT offer an action that would fail |

---

## 8. Use cases

### 8.1 Catalogue

| ID | Use case | Primary actor | Scope item |
|---|---|---|---|
| UC-01 | Sign in and open the workspace | All | SC-14 |
| UC-02 | Review the claim record list | Claim Assessor, Fraud Specialist | SC-01 |
| UC-03 | Find a claim directly | Claim Assessor, Fraud Specialist | SC-01 |
| UC-04 | Open the claim detail | Claim Assessor, Fraud Specialist | SC-02 |
| UC-05 | Read the assessment | Claim Assessor | SC-02 |
| UC-06 | Inspect the provenance of the assessment | Claim Assessor | SC-05 |
| UC-07 | Inspect the inference environment | Claim Assessor | SC-05 |
| UC-08 | Inspect the documents of a version | Claim Assessor | SC-03 |
| UC-09 | Open a document | Claim Assessor | SC-03 |
| UC-10 | Inspect the rule verdicts | Claim Assessor | SC-04 |
| UC-11 | Compare evaluations of a version | Claim Assessor | SC-07 |
| UC-12 | Compare versions of a claim | Claim Assessor | SC-07 |
| UC-13 | Trigger an evaluation | Claim Assessor | SC-06 |
| UC-14 | Record feedback on an assessment | Claim Assessor | SC-08 |
| UC-15 | Read the feedback recorded on a claim | Claim Assessor | SC-08 |
| UC-16 | Carry an earlier observation forward | Claim Assessor | SC-08 |
| UC-17 | Save the assessment as a record | Claim Assessor | SC-09 |
| UC-18 | Raise an explanation request | Claim Assessor | SC-10 |
| UC-19 | Collect the result of an explanation request | Claim Assessor | SC-10 |
| UC-20 | Take up an explanation request | Explainability Analyst | SC-10 |
| UC-21 | Record the result of an explanation request | Explainability Analyst | SC-10 |
| UC-22 | Cancel an explanation request | Explainability Analyst | SC-10 |
| UC-23 | Find a rule | Administrator | SC-11 |
| UC-24 | Create a rule | Administrator | SC-11 |
| UC-25 | Change an active rule | Administrator | SC-11 |
| UC-25a | Deactivate a rule | Administrator | SC-11 |
| UC-26 | Maintain reference data | Administrator | SC-12 |
| UC-27 | Maintain the feedback catalogue | Administrator | SC-13 |
| UC-28 | Start a fraud evaluation | Fraud Specialist | SC-15 |
| UC-29 | Read the fraud evaluation | Fraud Specialist | SC-15 |

Each use case below states the actor, the goal, the trigger, the preconditions, the main flow, the alternate and exception flows, the postconditions and the business rules that govern it.

### 8.2 UC-01 Sign in and open the workspace

| | |
|---|---|
| **Actor** | Any authenticated user |
| **Goal** | Reach the workspace the role entitles the user to |
| **Trigger** | The user opens the application |
| **Preconditions** | The user exists in the identity provider and holds at least one application role |

**Main flow**

1. The user opens the application and is redirected to the identity provider.
2. The user authenticates.
3. The application establishes the session and reads the roles asserted for the user.
4. The application renders the global frame with only the entry points the roles permit.
5. A Claim Assessor or a Fraud Specialist lands on the claim record list.

**Alternate flows**

1a. The user holds the Administrator role only. The application opens the administration workspace.
1b. The user holds the Explainability Analyst role only. The application opens the explanation request list.

**Exception flows**

2a. Authentication fails. The application states that the sign in did not succeed and offers to retry. It MUST NOT reveal whether the account exists.
3a. The user holds no application role. The application states that the account has no access to this application and names the contact point.

**Postconditions** The session is established and every subsequent action is attributable to this user.

**Governing rules** AP-01, AP-02, AP-05, AP-06

### 8.3 UC-02 Review the claim record list

| | |
|---|---|
| **Actor** | Claim Assessor, Fraud Specialist |
| **Goal** | See the claims that need attention and choose one |
| **Trigger** | Sign in, or return from a claim |
| **Preconditions** | The user is authenticated and holds the Claim Assessor role |

**Main flow**

1. The application presents the claims the user may see, one row for each claim, carrying its current version.
2. Each row states the claim, the policy, the current version, the date on which that version was received and the processing status of that version.
3. The user sorts the list by claim, by policy or by date of receipt to bring the relevant work to the top.
4. The user moves through pages of the list and chooses the page size.
5. The user opens the detail of the current version of the chosen claim.

**Alternate flows**

3a. The user sorts by processing status to isolate the claims whose current version has not been evaluated.
3b. The user sorts by date of receipt to see the claims that most recently received material.

**Exception flows**

1a. The list is empty. The application states that no claims are available rather than presenting an empty table without explanation.
1b. The list cannot be loaded. The application states that the records could not be retrieved and offers to retry.

**Postconditions** None. The list does not change state.

**Governing rules** BR-06, BR-43

**Notes** One row represents one claim and carries its current version, being the one most recently received. The claim and policy identifiers therefore appear once per claim rather than once per version, which is what keeps the list readable at production volume. The sequence of a single claim is read in the version history inside the claim detail. The date of the evaluation is not an ordering attribute, see SR-04.

### 8.4 UC-03 Find a claim directly

| | |
|---|---|
| **Actor** | Claim Assessor, Fraud Specialist |
| **Goal** | Reach a known claim without going through the list |
| **Trigger** | The user has a claim or policy number from a colleague, a customer or a task |
| **Preconditions** | The user is authenticated |

**Main flow**

1. The user enters a claim number or a policy number in the search field of the global frame.
2. The application returns the matching records.
3. The user opens the one they need.

**Exception flows**

2a. Nothing matches. The application states that no record matches the entered value.
2b. The user has no access to the matching record. The application states that no record matches, and MUST NOT disclose the existence of a record the user may not see.

**Postconditions** None.

**Governing rules** AP-01, AP-03

### 8.5 UC-04 Open the claim detail

| | |
|---|---|
| **Actor** | Claim Assessor, Fraud Specialist |
| **Goal** | Reach the working surface for one version and one evaluation |
| **Trigger** | Selection from the list, from search or from a link |
| **Preconditions** | The version exists and the user may see it |

**Main flow**

1. The application opens the detail of the selected version with its most recent evaluation displayed.
2. The header identifies the claim, the claim context and the trace identifier of the displayed evaluation.
3. The sections of the detail are presented in the order of the review sequence in 7.5.

**Alternate flows**

1a. The version has not been evaluated. The detail opens without an assessment, states that the version has not been assessed and, where the role permits, offers to evaluate it.
1b. The most recent evaluation failed. The detail states that the evaluation failed and presents the last successful assessment explicitly labelled as earlier, see BR-45.

**Exception flows**

1c. The version cannot be loaded. The application states so and returns the user to the list.

**Postconditions** None.

**Governing rules** BR-45, BR-48

### 8.6 UC-05 Read the assessment

| | |
|---|---|
| **Actor** | Claim Assessor |
| **Goal** | Understand what the evaluation established and what it could not settle |
| **Trigger** | The claim detail is open |
| **Preconditions** | The displayed version has at least one completed evaluation |

**Main flow**

1. The application presents the permanent notice that this is a recommendation and not a decision.
2. The application presents the rules summary, being the number of rules evaluated and the number passed, failed and unresolved.
3. The application presents what the evaluation established, by area of the assessment.
4. The application presents what could not be resolved and what would be needed to resolve it.
5. The application presents the actions the adjuster may consider.

**Alternate flows**

5a. The evaluation completed but the model departed from the immutability instruction. The application states that the assessment was produced with reservations.

**Postconditions** None.

**Governing rules** BR-11, BR-16, BR-17, BR-18, and chapter 12 in full

**Notes** The absence of a single summarising verdict is deliberate and is specified in BR-16. The counts are presented separately and unresolved is never added to failed.

### 8.7 UC-06 Inspect the provenance of the assessment

| | |
|---|---|
| **Actor** | Claim Assessor |
| **Goal** | Establish which version and which run is on screen and what produced it |
| **Trigger** | The claim detail is open |
| **Preconditions** | An evaluation is displayed |

**Main flow**

1. The application states the version and the evaluation within it, prominently enough that the user cannot mistake which record is displayed.
2. The application states the date as of which the assembled data is valid and the time of the evaluation run.
3. The application states the trace identifier and allows the user to copy it.
4. The application states the model, the rule set and the prompt template that produced the assessment.

**Postconditions** None.

**Governing rules** BR-10, BR-34, BR-48

**Notes** All values are bound to the displayed version and evaluation and change together with them. An assessment made weeks earlier is never described in terms of the present configuration of the system.

### 8.8 UC-07 Inspect the inference environment

| | |
|---|---|
| **Actor** | Claim Assessor, also used by support and audit |
| **Goal** | Establish the conditions the assessment was produced under |
| **Trigger** | The user opens the help control beside the model identifier |
| **Preconditions** | An evaluation is displayed and its environment was recorded |

**Main flow**

1. The application opens the environment over the detail without leaving the claim.
2. The application states, in six plain language lines, which model answered, how it is deployed, whether the run is repeatable, whether the input fitted, whether the output was cut off and how the run ended.
3. Each line carries the figures that support it.
4. The user closes the view and returns to the assessment.

**Alternate flows**

4a. The user opens the audit detail and sees the recorded values grouped by model identity, deployment, runtime configuration, request parameters, model limits and capabilities, and the record of the run.
4b. A recorded value and the conditions of the run do not agree. The group carries a short advisory note stating the discrepancy.

**Exception flows**

1a. The environment was not recorded for this evaluation, which is possible for runs produced before the environment was captured. The application states that it is not available for this run rather than presenting empty fields.

**Postconditions** None. The view is read only.

**Governing rules** BR-12, BR-13, BR-14, BR-15

### 8.9 UC-08 Inspect the documents of a version

| | |
|---|---|
| **Actor** | Claim Assessor |
| **Goal** | See what evidence the assessment was made on |
| **Trigger** | The claim detail is open |
| **Preconditions** | The version has at least one document |

**Main flow**

1. The application lists the documents of the version with the file name, the content type and the time of filing.
2. Where an extraction derived attributes from a document, the application presents them with it.
3. Where a document was reduced before processing, the application states so.

**Alternate flows**

1a. The version has no documents. The application states that no documents are attached to this version.

**Postconditions** None.

**Governing rules** BR-07, BR-08, BR-09

**Notes** Only the documents as received are listed. Extracts prepared for evaluation are a processing artefact and are not evidence in the claim file.

### 8.10 UC-09 Open a document

| | |
|---|---|
| **Actor** | Claim Assessor |
| **Goal** | Read the content of one document without losing the assessment |
| **Trigger** | The user selects a document |
| **Preconditions** | The document exists and the user may see the claim |

**Main flow**

1. The application opens the content of the document over the claim detail.
2. The application presents the identity of the document, its type, its filing dates and its extracted attributes alongside the content.
3. The user closes the view and returns to the assessment at the point they left it.

**Exception flows**

1a. The content cannot be retrieved. The application states so and keeps the document listed, because the fact that the document exists is itself information.

**Postconditions** None.

**Governing rules** BR-08, BR-09

### 8.11 UC-10 Inspect the rule verdicts

| | |
|---|---|
| **Actor** | Claim Assessor |
| **Goal** | Check the basis of the assessment rule by rule |
| **Trigger** | The claim detail is open |
| **Preconditions** | An evaluation is displayed |

**Main flow**

1. The application lists the rules evaluated, each with its identifier, its formal requirement, its verdict and the reasoning entries behind the verdict.
2. The user reads the reasoning for a rule whose verdict they want to check.
3. The user moves from a reasoning entry to the document it refers to.

**Alternate flows**

1a. The user filters the list to one verdict, most often to the unresolved rules, because those are what drive the next action on the claim.

**Postconditions** None.

**Governing rules** BR-17, BR-22, BR-47

**Notes** The reasoning entries are what make the assessment inspectable. A verdict without its reasoning would have to be taken on trust, which is the outcome this application exists to avoid.

### 8.12 UC-11 Compare evaluations of a version

| | |
|---|---|
| **Actor** | Claim Assessor |
| **Goal** | Understand why two assessments of the same evidence differ |
| **Trigger** | The user expands the evaluation history of the displayed version |
| **Preconditions** | The version has more than one evaluation |

**Main flow**

1. The application lists the evaluations of the displayed version, each with its execution identifier, its position within the version, when it ran and who started it.
2. The user selects an earlier evaluation.
3. The application loads that evaluation, and the provenance, the assessment, the verdicts and the environment all change with it.

**Postconditions** The displayed evaluation changes. Nothing is modified.

**Governing rules** BR-03, BR-10, BR-48

**Notes** Because the environment is bound to the evaluation, a difference between two runs of the same version can be attributed to a change in the conditions rather than to the evidence, which is the purpose of this use case.

### 8.13 UC-12 Compare versions of a claim

| | |
|---|---|
| **Actor** | Claim Assessor |
| **Goal** | See how the claim file developed as material arrived |
| **Trigger** | The user expands the version history |
| **Preconditions** | The claim has more than one version |

**Main flow**

1. The application lists the versions of the claim, each with its time of receipt, the name it was filed under, the channel it came through, the number of documents it includes, counted cumulatively under BR-02, and the number of times it has been evaluated.
2. The user selects an earlier version.
3. The application loads that version with its own evaluations, and the evaluation history is replaced by that version's evaluations.

**Postconditions** The displayed version changes. Nothing is modified.

**Governing rules** BR-01, BR-02, BR-48

### 8.14 UC-13 Trigger an evaluation

| | |
|---|---|
| **Actor** | Claim Assessor |
| **Goal** | Obtain an assessment of the current state of the file |
| **Trigger** | New documents have arrived, or the rule base or configuration has moved on |
| **Preconditions** | The displayed version is ready to evaluate or has already been evaluated |

**Main flow**

1. The user starts an evaluation of the displayed version.
2. The application states that the evaluation is running and that it may take some time.
3. The processor evaluates the version and records the result.
4. The application presents the new evaluation as the displayed one and keeps the previous evaluations available.

**Alternate flows**

2a. The user leaves the claim while the evaluation runs. The result is available when they return, because the run belongs to the version and not to the session.

**Exception flows**

3a. The evaluation fails. The application states that it failed, states what is known about why, and keeps the last successful assessment available and labelled as earlier.
1a. An evaluation of the version is already running. The application states so and does not start a second one.

**Postconditions** A further evaluation of the version exists. The version itself is unchanged, see BR-01.

**Governing rules** BR-01, BR-03, BR-43, BR-45

### 8.15 UC-14 Record feedback on an assessment

| | |
|---|---|
| **Actor** | Claim Assessor |
| **Goal** | State professionally where the assessment was wrong or incomplete, and have the system take it into account |
| **Trigger** | The adjuster disagrees with a finding, or knows something the evaluation did not |
| **Preconditions** | An evaluation is displayed |

**Main flow**

1. The user writes the observation.
2. The user opens the reason catalogue, which is grouped by the part of the system the observation concerns.
3. The user selects between one and three reasons. The application states throughout how many selections are permitted and how many are made.
4. The user confirms. The control is labelled so that it is evident that confirming also starts an evaluation.
5. The application records the observation against the displayed evaluation, together with the version and the wording of the recommendation it concerns.
6. The processor starts a further evaluation of the same version with the observation included in the input.
7. The application presents the new assessment when it is available.

**Alternate flows**

3a. The user selects a reason from the Other group. A written description becomes mandatory.
4a. The user abandons the entry. Nothing is recorded and no evaluation is started.

**Exception flows**

3b. The user tries to select a fourth reason. The application prevents it and states the limit rather than silently ignoring the selection.
1a. The user confirms without text. The application states that an observation requires a text.
2a. The user confirms without a reason. The application states that at least one reason is required.
6a. The evaluation that follows fails. The observation remains recorded, because it is a professional statement in its own right and is not lost because a run failed.

**Postconditions** The observation is recorded against the evaluation it responds to, and a further evaluation of the version exists or has failed with a stated reason.

**Governing rules** BR-23, BR-24, BR-27, BR-44, BR-49, BR-50, BR-53

**Notes** Reasons are never pre selected and the catalogue is never filtered by the content of the claim. Pre selecting would suggest an answer, and filtering would hide the reason that applies when the system failed to notice something.

### 8.16 UC-15 Read the feedback recorded on a claim

| | |
|---|---|
| **Actor** | Claim Assessor |
| **Goal** | See what colleagues have already observed about this claim |
| **Trigger** | The claim detail is open |
| **Preconditions** | At least one observation has been recorded |

**Main flow**

1. The application lists the observations recorded on the claim.
2. Each entry states who recorded it, when, against which version and evaluation, and with which classification.
3. The user filters the list by reason to see one kind of observation.

**Postconditions** None.

**Governing rules** BR-50, BR-52

### 8.17 UC-16 Carry an earlier observation forward

| | |
|---|---|
| **Actor** | Claim Assessor |
| **Goal** | Keep a point alive that a new version would otherwise lose |
| **Trigger** | A new version was created and the earlier point still applies |
| **Preconditions** | An earlier observation exists on the claim |

**Main flow**

1. The user opens an earlier observation.
2. The user copies it into a new observation.
3. The user adjusts the text and the reasons as needed and confirms, which continues as UC-14 from step 4.

**Postconditions** A new observation exists against the current evaluation. The earlier observation is unchanged.

**Governing rules** BR-51, BR-52

**Notes** Copying is deliberate rather than automatic. Carrying every earlier remark forward would resend points that have since been addressed, which is the behaviour BR-44 exists to prevent.

### 8.18 UC-17 Save the assessment as a record

| | |
|---|---|
| **Actor** | Claim Assessor, Administrator |
| **Goal** | Place in the claim file a record of what the system knew and concluded at this moment |
| **Trigger** | The adjuster needs the assessment in the claim file or in a case review |
| **Preconditions** | The user may open the claim detail and an evaluation is displayed |

**Main flow**

1. The user requests the record for the displayed version and evaluation.
2. The application produces a document containing, in a fixed order, the evaluation context with the model, the model that served the call, the prompt template and the trace identifier, the assessment, the claim details, the policy details, the documents of the version, the rule verdicts with their reasoning, the feedback recorded against the evaluation, the evaluation history of the version and the version history of the claim. Explanation requests and fraud evaluations are not part of the record, see BR-75.
3. The document opens with the permanent notice and states who produced the record and when.
4. The user receives the document.

**Alternate flows**

1a. An evaluation of the version is running. The application states that the record cannot be produced while an evaluation is in progress.

**Exception flows**

2a. The record cannot be produced. The application states so and does not deliver a partial document.

**Postconditions** A record exists outside the application. Nothing in the application changes.

**Governing rules** BR-15, BR-75, and chapter 12 in full

**Notes** The record is produced on the server rather than in the browser, because part of its content, in particular the log of which rules were applied, is held internally and is never sent to the client. How the record is then used or shared is left to the assessor. The record is available to the Claim Assessor and the Administrator, see 5.4, and the service refuses it to any other role.

### 8.19 UC-18 Raise an explanation request

| | |
|---|---|
| **Actor** | Claim Assessor and, for a fraud evaluation, the Fraud Specialist |
| **Goal** | Obtain an explanation of how the model reached a particular result |
| **Trigger** | A result cannot be understood from the reasoning presented |
| **Preconditions** | An evaluation is displayed and the role permits raising a request |

**Main flow**

1. The user raises a request for the displayed evaluation.
2. The application asks what needs explaining.
3. The user states the question.
4. The application registers the request against that evaluation, confirms it and offers a direct link to it.
5. The claim detail shows the number of explanation requests raised for the claim, across all its versions and evaluations, as a link to the request list filtered to that claim.

**Exception flows**

3a. The user confirms without a question. The application does not create the request and states that a question is required.

**Alternate flows**

1a. The user is the Fraud Specialist and the Fraud evaluation tab is displayed. The request is bound to the displayed fraud evaluation and becomes a fraud request, see BR-86. The number of requests in the claim detail counts it only for the Fraud Specialist who raised it, see BR-87.

**Postconditions** A registered request exists, bound to one evaluation and attributable to the requester.

**Governing rules** BR-28, BR-29, BR-30, BR-86, BR-87, AP-02

### 8.20 UC-19 Collect the result of an explanation request

| | |
|---|---|
| **Actor** | Claim Assessor, Fraud Specialist for a fraud request |
| **Goal** | Read the answer to a question that was asked |
| **Trigger** | The request reaches a completed state |
| **Preconditions** | The user raised the request |

**Main flow**

1. The user opens the request from the request list, reached directly or through the link in the claim detail that shows the requests of that claim.
2. The application presents the question as it was stated, the comment the analyst recorded and the attached documents.
3. The user downloads an attachment.

**Alternate flows**

2a. The request was cancelled. The application presents the stated reason and no result.
2b. The request is initial or in progress. The application presents the question and the status, and no comment or attachment, because the result is not final until the request is completed.

**Exception flows**

1a. The user did not raise the request. The application does not present it and does not disclose that it exists, see AP-04.

**Postconditions** None.

**Governing rules** AP-04, BR-31, BR-57, BR-66, BR-67, BR-87

### 8.21 UC-20 Take up an explanation request

| | |
|---|---|
| **Actor** | Explainability Analyst |
| **Goal** | Begin work on a registered question |
| **Trigger** | A request is waiting |
| **Preconditions** | The user holds the Explainability Analyst role |

**Main flow**

1. The application lists the requests with their identifier, the time raised, the requester, the status, the time resolved, the claim and evaluation they concern, and their type, where a fraud request is marked Fraud.
2. The user searches by claim number or filters by status, by type and by date range.
3. The user opens a request.
4. The application presents, read only, the claim and the version, the evaluation, the trace identifier, the model, the rule set, the prompt template and the inference environment of that run, together with the requester and the question as stated.
5. The user starts the explanation from the request detail, where the transition is offered next to the status, and the request moves to in progress.

**Alternate flows**

4a. The request is a fraud request. The link back to the claim opens the claim detail on the Fraud evaluation tab with the fraud evaluation the request concerns, read only, see SR-56.

**Postconditions** The request is in progress and the transition is recorded with its author and time.

**Governing rules** BR-54, BR-55, BR-56, AP-07

### 8.22 UC-21 Record the result of an explanation request

| | |
|---|---|
| **Actor** | Explainability Analyst |
| **Goal** | Return the explanation and close the question |
| **Trigger** | The explanation has been prepared outside the application |
| **Preconditions** | The request is in progress |

**Main flow**

1. The user writes a comment setting out what the explanation established and saves it. While the request is in progress the comment can be saved as often as needed, so work may continue over several sessions.
2. The user selects the documents that make up the explanation and uploads them as a batch.
3. The application lists the attachments with their file name, size and upload time.
4. The user completes the request. Completion adds nothing new. It confirms the saved comment and the attachments.
5. The application records the completion with its author and time, and the comment and the attachments become immutable.

**Exception flows**

4a. The user completes the request without a saved comment or without an attachment. The application prevents it and states what is missing.
2a. A file of a format that executes in the browser is offered. The application refuses it and states which formats are accepted.

**Postconditions** The request is completed and carries an immutable result that the requester may read and download.

**Governing rules** BR-31, BR-55, BR-56, BR-57, BR-67

### 8.23 UC-22 Cancel an explanation request

| | |
|---|---|
| **Actor** | Explainability Analyst |
| **Goal** | Close a question that will not be answered |
| **Trigger** | The question cannot be answered, is a duplicate or is outside the scope of the explanation path |
| **Preconditions** | The request is initial or in progress |

**Main flow**

1. The user cancels the request and states the reason.
2. The application records the cancellation with its author, its time and the stated reason.
3. The requester sees the cancellation and its reason.

**Exception flows**

1a. The user cancels without a reason. The application prevents it. A cancellation without a reason leaves the requester with nothing.

**Postconditions** The request is cancelled and the reason is retained.

**Governing rules** BR-54, BR-55, BR-56, BR-66

### 8.24 UC-23 Find a rule

| | |
|---|---|
| **Actor** | Administrator |
| **Goal** | Locate a rule in a base of several hundred |
| **Trigger** | A change to the obligations, a review, or a question about why a rule was applied |
| **Preconditions** | The user holds the Administrator role |

**Main flow**

1. The application presents the rule catalogue with the identifier, a preview of the rule text, the product the rule is scoped to and the date from which it is valid.
2. The user searches within the rule text.
3. The user filters by product, by coverage and by insured subject.
4. The user opens the rule.

**Postconditions** None.

**Governing rules** BR-19

### 8.25 UC-24 Create a rule

| | |
|---|---|
| **Actor** | Administrator |
| **Goal** | Add an obligation to the rule base |
| **Trigger** | A product condition or a legal requirement is not represented in the base |
| **Preconditions** | The user holds the Administrator role and the source document is registered |

**Main flow**

1. The user starts a new rule.
2. The user chooses the rule set, which is mandatory and defaults to Claim assessment. The user then states the categorization, being the product, the coverage, the insured subject, the risk group and the risk, each optional and each carrying at most one value. Each list offers the whole catalogue and any combination may be chosen.
3. The user states the rule text, the source document, the business identifier, the gate and the validity window. The order of evaluation is derived from the gate.
4. The user saves, and the rule is created as the active version.

**Alternate flows**

2a. The user leaves the scoping empty. The rule becomes a general rule that is applied in every evaluation, and the application states this consequence before the rule is saved.
2b. A value in a categorization list is disabled. The application does not offer it.
2c. The rule is a fraud indicator rule. The user chooses the rule set Fraud indicators and the gate Fraud Indication. The rule is then selected only by fraud evaluations, see BR-81.

**Exception flows**

4a. A mandatory field is missing. The application names the field and does not save.

**Postconditions** An active rule version exists and is selected by evaluations from that point on.

**Governing rules** BR-19, BR-21, BR-58, BR-59, BR-61, BR-64, BR-69, BR-71, BR-81

### 8.26 UC-25 Change an active rule

| | |
|---|---|
| **Actor** | Administrator |
| **Goal** | Correct or update an obligation without losing the version that was in force |
| **Trigger** | A condition changed, or a defect in the rule text was found |
| **Preconditions** | An active version of the rule exists |

**Main flow**

1. The user opens the active rule and chooses Edit.
2. The user changes the rule text, the rule set, the categorization, the source document, the gate or the validity window. The business identifier and the order are not edited.
3. The user saves.
4. The application creates a new active version with the changes and moves the previous version to history.

**Alternate flows**

2a. The rule carries a categorization value that has since been disabled. The value is kept, but it is not offered if the user chooses another one.
2b. The user changes the rule set. The change is an edit like any other, and the previous version keeps its original rule set in history, see BR-71.

**Exception flows**

1a. The user opens a historical or deactivated version. The application does not offer Edit.

**Postconditions** A new active version exists. The previous version is retained and remains readable, so that assessments made earlier can still be read against it.

**Governing rules** BR-20, BR-21, BR-58, BR-59, BR-60, BR-61, BR-69, BR-71

### 8.26a UC-25a Deactivate a rule

| | |
|---|---|
| **Actor** | Administrator |
| **Goal** | Withdraw an obligation that no longer applies |
| **Trigger** | A product condition was withdrawn, or the rule was created by mistake |
| **Preconditions** | An active version of the rule exists |

**Main flow**

1. The user opens the active rule and chooses Deactivate.
2. The application asks for the reason and states that deactivation is final and that the rule will no longer be applied to new evaluations.
3. The user states the reason and confirms.
4. The application moves the rule to the deactivated state and retains the reason with it.

**Exception flows**

3a. The user does not state a reason. The application does not deactivate the rule.

**Postconditions** The rule is no longer selected for evaluations. It remains readable together with the reason for its deactivation, and evaluations that used it are unaffected. Its business identifier may be used by a new rule.

**Governing rules** BR-22, BR-61, BR-68

### 8.27 UC-26 Maintain reference data

| | |
|---|---|
| **Actor** | Administrator |
| **Goal** | Keep the vocabularies that scope rules correct |
| **Trigger** | A product change, or a rule that cannot be scoped with the existing values |
| **Preconditions** | The user holds the Administrator role |

**Main flow**

1. The user opens the catalogue they need. The catalogue Rule set is maintained here as well.
2. The application presents the items with their code, their name, their type and whether they are disabled.
3. The user adds an item by stating its code and its name, corrects the name of an existing item, or disables or enables an item. The code of an existing item cannot be changed.

**Alternate flows**

3a. The item is synchronized from an integrated system. The application presents it read only and states where it is maintained.

**Exception flows**

3b. The user tries to delete an item. The application does not offer deletion and offers disabling instead.

**Postconditions** The catalogue reflects the current product configuration and rule scoping continues to work.

**Governing rules** BR-32, BR-33, BR-61, BR-65, BR-69, BR-71

**Notes** A wrong value in reference data does not produce an error. It produces an assessment that covers the wrong set of obligations without anyone noticing, so a change here should be checked against the rules that carry the item.

### 8.28 UC-27 Maintain the feedback catalogue

| | |
|---|---|
| **Actor** | Administrator |
| **Goal** | Keep the classification of feedback aligned with the failure modes that actually occur |
| **Trigger** | A new failure mode becomes apparent, or a reason is no longer used |
| **Preconditions** | The user holds the Administrator role |

**Main flow**

1. The application presents the catalogue with the code, the group, the label and help text, and the state of each reason.
2. The user adds a reason, or changes the label or the help text of an existing one.
3. The user deactivates a reason that is no longer to be offered.

**Alternate flows**

3a. The reason is still in use. The deactivation proceeds and recorded feedback is unaffected, because the stored value is the code and not the wording. The number of records depending on the reason is not presented, see SR-41 and RI-11.

**Exception flows**

2a. The user tries to change the code of an existing reason. The application does not permit it, because recorded feedback refers to the code.
3b. The user tries to delete a reason. The application does not permit deletion and offers deactivation instead.

**Postconditions** The catalogue changes for future feedback. Feedback already recorded is unaffected.

**Governing rules** BR-24, BR-25, BR-26, BR-61

**Notes** Maintaining the catalogue in the application rather than in configuration is deliberate. The classification has to be able to evolve with the system as new failure modes become apparent, and waiting for a release would mean that the period in which a new failure mode is most interesting is the period in which it cannot be recorded.

### 8.29 UC-28 Start a fraud evaluation

| | |
|---|---|
| **Actor** | Fraud Specialist |
| **Goal** | Find out whether the file of the displayed version shows fraud indicators |
| **Trigger** | The Fraud Specialist decides that the claim deserves the check, or new documents have arrived and created a new version |
| **Preconditions** | The version is ready to evaluate or evaluated. No fraud evaluation of the version is running and none has completed |

**Main flow**

1. The user selects Fraud evaluation in the claim header of the displayed version.
2. The application states that the fraud evaluation is running and may take some time.
3. The processor selects the fraud rules, evaluates the version and records the result, see P8.
4. The application shows the fraud evaluation in the Fraud evaluation tab.

**Alternate flows**

2a. The user leaves the claim while the run continues. The result is available when they return, because the run belongs to the version.

**Exception flows**

1a. A fraud evaluation of the version is running or has completed. The action is inactive and says why.
1b. No fraud rule applies to the claim. The application says so and does not start a run.
3a. The run fails. The tab states that it failed, what is known about why and the trace identifier, and offers to run it again.

**Postconditions** The version has its fraud evaluation. The version and its standard evaluations are unchanged.

**Governing rules** AP-07, BR-79, BR-81 to BR-85

### 8.30 UC-29 Read the fraud evaluation

| | |
|---|---|
| **Actor** | Fraud Specialist |
| **Goal** | Understand which indicators are present and what to verify next |
| **Trigger** | A fraud evaluation of the version has completed |
| **Preconditions** | The version has a completed fraud evaluation |

**Main flow**

1. The user opens the Fraud evaluation tab of the claim detail.
2. The application shows the fixed notice, the fraud evaluation context, the counts, the summary, the missing information and the recommendations.
3. The user filters the fraud rules by verdict and reads the reasoning of each indicator that is present.
4. The user checks each indicator against the claim, the policy and the documents, which stay visible in the tab.
5. The user decides outside the application what to verify next.

**Alternate flows**

1a. The user chooses an earlier version in the version history. The application shows the fraud evaluation of that version, or no tabs if it has none.
2a. The run completed with warnings. The fraud evaluation context states it and the result is presented with reservations, see BR-11.
2b. The user downloads the fraud evaluation as a JSON file with Download in the fraud evaluation context, see BR-88.
3a. The reasoning of a verdict is not enough to understand it. The user raises an explanation request on the fraud evaluation with Explain, see UC-18 and BR-86.

**Postconditions** None. Reading the result changes nothing in the application.

**Governing rules** AP-07, BR-17, BR-72 to BR-76, BR-86, BR-88, WR-11 to WR-14

**Notes** The result is need to know. It does not appear in the claim list, in search, in the header or in the saved record, and no other role sees that it exists, apart from the Explainability Analyst working on a fraud request about it.

---

## 9. Screen requirements

This chapter states what each screen has to contain and what the user has to be able to do on it. The layout of the screens is described in chapter 10. Visual design and component behaviour belong to the solution design.

### 9.1 Screen inventory

| ID | Screen | Actor | Purpose |
|---|---|---|---|
| SCR-01 | Global frame | All | Navigation, search, identity and system status present on every screen |
| SCR-02 | Claim records | Claim Assessor, Fraud Specialist | Triage and entry into a claim |
| SCR-03 | Claim detail | Claim Assessor, Fraud Specialist | The working surface for one version and one evaluation, and for the Fraud Specialist also for its fraud evaluation |
| SCR-04 | Inference environment | Claim Assessor, Fraud Specialist, support, audit | The conditions a displayed assessment was produced under |
| SCR-05 | Document view | Claim Assessor | The content and attributes of one document |
| SCR-06 | Reason selection | Claim Assessor | Classification of an observation |
| SCR-07 | Explanation request entry | Claim Assessor, Fraud Specialist | Statement of a question about a run |
| SCR-08 | Explanation request list | Explainability Analyst, Claim Assessor, Fraud Specialist | Tracking of requests |
| SCR-09 | Explanation request detail | Explainability Analyst, Claim Assessor, Fraud Specialist | The surface on which a request is answered |
| SCR-10 | Rules management | Administrator | The rule catalogue |
| SCR-11 | Rule detail | Administrator | One rule version |
| SCR-12 | Reference data | Administrator | The insurance vocabularies |
| SCR-13 | HITL reasons | Administrator | The feedback catalogue |

### 9.2 SCR-01 Global frame

| Element | Requirement |
|---|---|
| Search | A single field that finds a claim or a claim version by claim number or policy number. No filter panel and no advanced search, because the field exists to shortcut the list rather than to replace it |
| Entry to the administration workspace | Rendered only for the Administrator role |
| Entry to the explanation workspace | Rendered only for roles that hold access to it |
| Identity | The authenticated user and the session date |
| System status | The state of the system and the identifier of the current production model |

| ID | Requirement |
|---|---|
| SR-01 | The frame MUST state which model is in production today, and the claim detail MUST state which model produced the assessment on screen. The two are different statements and MUST NOT be presented as one |
| SR-02 | An entry point a role does not hold MUST NOT be rendered, see AP-02 |

### 9.3 SCR-02 Claim records

| Column | Content |
|---|---|
| Claim | The claim number, shown once per claim |
| Policy | The policy number |
| Current version | The code of the most recent version of the claim followed by its order, see BR-70 |
| Creation date | When the current version was received. The ordering attribute of the list |
| Status | The processing status of the current version, evaluated or ready to evaluate |
| Detail | The action that opens the current version |

| ID | Requirement |
|---|---|
| SR-03 | One row MUST represent one claim and MUST carry the current version of that claim, being the version with the most recent date of receipt |
| SR-04 | The list MUST be orderable by claim, by policy and by date of receipt. The date of the evaluation MUST NOT be used as the ordering attribute, because it records when an evaluation was run and not when the material arrived |
| SR-05 | The list MUST be paginated with a selectable page size and MUST offer a refresh, because a version may be created while the list is open |
| SR-06 | Claims whose current version has not been evaluated MUST remain in the list and MUST be distinguishable, because they are the outstanding work |
| SR-06a | The grouping of versions into one row per claim MUST be produced by the service, because the list is paginated and the versions of one claim must not be split across pages |

### 9.4 SCR-03 Claim detail

The detail is organized in the order of the review sequence in 7.5.

| Section | Content requirement |
|---|---|
| Claim header | The claim, the claim context, the trace identifier of the displayed evaluation, the actions available for the claim, and the number of explanation requests of the claim that the user may see, as a link to the request list filtered to that claim. A fraud request is counted only for the Fraud Specialist who raised it and for the Explainability Analyst. Where the claim has no such request, the link is not shown |
| Evaluation context | The version and the evaluation on screen, the date as of which the data is valid, the time of the run, the trace identifier, the model, the rule set and the prompt template |
| Assessment | The permanent notice, the rules summary, the findings, the missing information and the recommendations |
| Claim details | The claim as reported, see 6.4 |
| Policy details | The policy context at the date of loss, see 6.5 |
| Documents of the version | The documents as filed with their extracted attributes |
| Rule evaluation | Each rule with its requirement, verdict and reasoning |
| Feedback | The observations recorded on the claim, filterable by reason, and the entry of a new observation |
| Evaluation history of the version | The runs of the displayed version |
| Version history of the claim | The versions of the claim |

| ID | Requirement |
|---|---|
| SR-07 | The version and the evaluation on screen MUST be stated prominently and MUST be visible without scrolling |
| SR-08 | The sections that carry volume, being the documents, the rule verdicts, the feedback and the two histories, MUST be collapsible and collapsed when the detail opens, and the counts MUST be visible while they are collapsed |
| SR-09 | Every identifier presented MUST be copyable |
| SR-10 | An action the role does not permit MUST NOT be rendered |
| SR-11 | Where the displayed evaluation is not the most recent one, the screen MUST say so |

**Fraud evaluation tab.** For the Fraud Specialist, once a fraud evaluation of the displayed version has been started, the claim detail carries two tabs, Assessment and Fraud evaluation. The tabs switch only the sections that belong to an evaluation. The sections that belong to the claim and its version are shared.

| Section | Assessment tab | Fraud evaluation tab |
|---|---|---|
| Evaluation context | The context of the standard evaluation | The fraud evaluation context: the version and the fraud evaluation, the date as of which the data is valid, the time of the run, who started it, the model with its inference environment, the prompt template, the rule set and the trace identifier, and Download for the Fraud Specialist |
| Result | The assessment | Fraud indicators: the fixed notice, the counts, the summary, the missing information and the recommendations |
| Rules | Rule evaluation, collapsed, with a filter by verdict | Fraud rules evaluation, collapsed, with a filter by verdict, the rules listed by business identifier |
| Feedback | Unchanged | Not shown |
| Evaluation history of the version | Unchanged | Not shown. The fraud evaluation of an earlier version is opened through the version history |
| Claim details, policy details, documents of the version, version history of the claim | Shared | Shared |

When the tabs are shown, the sections that belong to an evaluation are grouped directly under them, so in the Assessment tab the rule evaluation, the feedback and the evaluation history come before the claim and policy details.

| ID | Requirement |
|---|---|
| SR-43 | The claim detail MUST open on the Assessment tab. The Fraud evaluation tab is opened on purpose |
| SR-44 | The tabs MUST appear only once a fraud evaluation of the displayed version has been started. A version without one shows the claim detail without tabs, and a fraud evaluation of an earlier version is not carried over |
| SR-45 | The four counts of the fraud result MUST be shown separately, each with its explanation for the fraud context, and Failed and Unresolvable MUST NOT be added up, see BR-17 |
| SR-46 | The tab row and the fraud evaluation context MUST name the version by its code and its position among the versions of the claim, and MUST state when the version is not the latest one |
| SR-47 | The model in the fraud evaluation context MUST open the inference environment of SCR-04 with the values recorded for the fraud run |
| SR-48 | The Fraud evaluation action in the claim header MUST be active when the version has no fraud evaluation or its last run failed. While a run is in progress, and once the version has a completed fraud evaluation, it MUST be inactive and MUST state why |
| SR-49 | The Fraud evaluation tab MUST show three states. Running states the version, when the run started and who started it. Failed states the time, what is known about the cause and the trace identifier, and offers to run it again. Completed shows the result, and completed with warnings is stated in the fraud evaluation context |
| SR-50 | For a role other than the Fraud Specialist the tabs and the Fraud evaluation action MUST NOT be rendered, and the claim detail MUST look as it does without a fraud evaluation, see AP-02 and AP-07. The only exception is the Explainability Analyst who opens the claim from a fraud request, see SR-56 |
| SR-54 | For the Fraud Specialist the Explain action MUST be rendered only while the Fraud evaluation tab is displayed, and the request MUST be bound to the displayed fraud evaluation |

### 9.5 SCR-04 Inference environment

| Level | Content requirement |
|---|---|
| First level | Six statements in plain language, being the model, the deployment, the repeatability, the input, the output and the run, each with the figures that support it |
| Audit level | The recorded values grouped by model identity, deployment, runtime configuration, request parameters, model limits and capabilities, and the record of the run, with advisory notes where a value and the conditions do not agree |

| ID | Requirement |
|---|---|
| SR-12 | The first level MUST be readable by an adjuster who is not an engineer. A parameter table is not an acceptable first level |
| SR-13 | The audit level MUST be closed by default |
| SR-14 | The deployment address MUST appear only at the audit level, see BR-15 |
| SR-15 | The view MUST be read only |

### 9.6 SCR-05 Document view

| ID | Requirement |
|---|---|
| SR-16 | The view MUST open over the claim detail and MUST return the user to the point they left |
| SR-17 | The identity, the type, the filing dates and the extracted attributes MUST be presented alongside the content |
| SR-18 | Where a document carries a capture time and a location, those MUST be presented in a form a person can judge rather than as raw coordinates |

### 9.7 SCR-06 Reason selection

| ID | Requirement |
|---|---|
| SR-19 | Reasons MUST be presented grouped by the part of the system they concern |
| SR-20 | Each entry MUST show its label and its code, because the code is what statistics are built on and an adjuster who reports a pattern needs to be able to quote it |
| SR-21 | The permitted number of selections MUST be stated throughout the interaction and not only when it is exceeded |
| SR-22 | Nothing MUST be pre selected and the catalogue MUST NOT be filtered by the claim, see BR-27 |

### 9.8 SCR-07 Explanation request entry

| ID | Requirement |
|---|---|
| SR-23 | The entry MUST require a stated question |
| SR-24 | The entry MUST state which evaluation the request will be bound to, because the user may have several on screen during one session |

### 9.9 SCR-08 Explanation request list

| Column | Content |
|---|---|
| Request | The request code |
| Claim | The claim number, placed before the version |
| Version | The polycontext version code followed by its order, see BR-70, and the evaluation the request is bound to |
| Raised | When it was raised |
| Requester | Who raised it |
| Type | Assessment or Fraud. A fraud request is marked Fraud |
| Status | Where it stands |
| Resolved | When it was resolved |

| ID | Requirement |
|---|---|
| SR-25 | The list MUST be searchable by claim number and filterable by status and by date range. It MUST accept the claim number as a filter passed from the claim detail and show that filter so the user can clear it |
| SR-26 | Status MUST be changed through the named transition available at the step, not by selecting a state. Transitions are offered on the request detail only. The list presents the current status and offers no transition |
| SR-27 | A Claim Assessor and a Fraud Specialist MUST see only their own requests, enforced where the data is served. A fraud request MUST NOT be served to the Claim Assessor, see BR-87. The Administrator is served no request at all, see 5.4 |
| SR-55 | A fraud request MUST be marked Fraud in the list and in the detail. The list MUST be filterable by type for the Explainability Analyst |

### 9.10 SCR-09 Explanation request detail

| Section | Content requirement |
|---|---|
| Request identity | The request code, the type, the claim number, the version by its code and the evaluation it concerns, the time raised, the status with the transitions available at that step, and a link back to the claim |
| The question | The question as written, with the requester and the time, immutable and copyable |
| Run details | The evaluation, the trace identifier, the model, the rule set, the prompt template and the inference environment, read only |
| Result | The comment of the analyst and the attached documents with name, size and upload time |

| ID | Requirement |
|---|---|
| SR-28 | The question MUST be presented as written and MUST NOT be editable by anyone |
| SR-29 | Attachments MUST be selectable first and uploaded as a batch, so that a set of evidence can be reviewed before it is committed |
| SR-30 | A completed request MUST present its result as immutable |
| SR-30a | The transitions available at the step MUST be presented next to the status in the request identity: Start explanation and Cancel while the request is initial, Complete and Cancel while it is in progress, and none once it is completed or cancelled |
| SR-30b | The comment and the attachments MUST be editable only while the request is in progress. In every other state the result section is read only, and while the request is initial it states that work begins with Start explanation |
| SR-30c | Complete MUST be prevented until a comment is saved and at least one document is attached, and Cancel MUST require a stated reason in a dialog. Both MUST be enforced by the service, see AP-01 |
| SR-30d | While the request is initial or in progress, the requester MUST see the question and the status but not the comment or the attachments. Once the request is cancelled, the requester sees the reason, see BR-66 and BR-67 |
| SR-56 | For a fraud request the link back to the claim MUST open the claim detail on the Fraud evaluation tab with the fraud evaluation the request concerns. For the Explainability Analyst the tab is read only and no Fraud evaluation action is rendered |
| SR-57 | The rule evaluation, in the claim detail without tabs and in the Assessment tab, and the fraud rules evaluation MUST offer a filter by verdict as four chips, All, Failed, Passed and Unresolvable, each with its count. All is selected when the section opens, and a chip shows only the rules with that verdict |
| SR-58 | The rule evaluation and the fraud rules evaluation MUST be collapsible and collapsed when the detail opens, and while collapsed each MUST show a badge with its counts, see SR-08 |
| SR-59 | For the Fraud Specialist the fraud evaluation context MUST carry Download, which saves the fraud evaluation as a JSON file, see BR-88. Download MUST be offered only for a completed run, with or without warnings, and MUST NOT be rendered for any other role |

### 9.11 SCR-10 Rules management

| ID | Requirement |
|---|---|
| SR-31 | The catalogue MUST present the identifier, a preview of the rule text, the product the rule is scoped to and the date from which it is valid |
| SR-32 | The catalogue MUST be searchable within the rule text and filterable by product, coverage and insured subject |
| SR-33 | The actions available on a rule MUST reflect the state of its version, see BR-63 |
| SR-51 | The catalogue MUST present the rule set of each rule and MUST be filterable by rule set. The filter MUST be empty by default, so that the catalogue shows both sets |

### 9.12 SCR-11 Rule detail

| Group | Fields |
|---|---|
| Categorization | Rule set, product, coverage, insured subject, risk group, risk |
| Source and context | Rule text, validity from and to, source document, business identifier, gate and workflow state. The order is derived from the gate and is not shown |

| ID | Requirement |
|---|---|
| SR-34 | The two groups MUST be visually separated, because the first answers when the rule applies and the second answers what it says and where it came from |
| SR-35 | The screen MUST state the workflow state of the version being viewed |
| SR-36 | Edit and Deactivate MUST be offered on an active version. No action is offered on a historical or deactivated version. Deactivate MUST require a reason |
| SR-36a | Each categorization field other than the rule set MUST offer the whole catalogue, independently of the values chosen in the other fields, and none of them is mandatory, see BR-64 |
| SR-36b | The insured subject field MUST be labelled Insured subject, in the singular, because it carries one value |
| SR-52 | Rule set MUST be the first field of the categorization. It MUST be mandatory and MUST default to Claim assessment for a new rule, see BR-71 |

### 9.13 SCR-12 Reference data

| ID | Requirement |
|---|---|
| SR-37 | Each catalogue MUST present its items with the code, the name and the Disabled flag, both in the list and in the item detail, see BR-32. The code is editable only when an item is created |
| SR-37a | Reference data items MUST NOT offer deletion. Disabled items MUST NOT be offered in the categorization lists of the rule form, see BR-69 |
| SR-38 | Synchronized items MUST be presented as read only and the place where they are maintained MUST be named |
| SR-39 | Both the catalogues and the items within a catalogue MUST be searchable |
| SR-39a | Every catalogue that scopes a rule, being product, coverage, insured subject, risk group and risk, MUST have its own page in Reference Data |
| SR-53 | The catalogue Rule set MUST have its own page in Reference Data, with the same behaviour as the other catalogues, see BR-65 and BR-69 |

### 9.14 SCR-13 HITL reasons

| ID | Requirement |
|---|---|
| SR-40 | Each entry MUST present its code, its group, the label and help text shown to the handler, and its state |
| SR-41 | Withdrawn on 28 October 2026. The usage count is not maintained, see the note below |
| SR-42 | Deletion MUST NOT be offered |

**Note on SR-40 and SR-41.** The catalogue was originally specified to carry the position of a
reason within its group and the number of observations referring to it. Neither is maintained,
decided on 28 October 2026. The catalogue holds fifteen reasons in five groups and is
maintained by a single administrator, so an explicit position adds little over the grouping
itself, and the usage count would require a counter kept on an entity that is otherwise a
static code table. The consequence is carried in RI-11.

---

## 10. User interface

This chapter describes how the screens of chapter 9 are laid out and what the user sees on them, region by region. It describes the screens as they are built and, for the fraud evaluation, as they were designed and approved. The requirements stay in chapter 9, and where the two chapters differ, chapter 9 governs. Screenshots of the screens are in the GNOTHEIA AGENT documentation. Colours, spacing and components belong to the solution design.

### 10.1 Layout principles

| Principle | How it shows on the screens |
|---|---|
| One working surface per claim | The whole review of a claim happens on one page, the claim detail. The inference environment, a document and the reason selection open in modal windows over it and return the user to the point they left |
| Identity before content | Every screen that concerns a claim names the claim, the version and the evaluation at its top, see BR-48 and SR-07 |
| Volume collapsed | Sections that carry volume open collapsed and show their count, see SR-08 |
| Absent rather than disabled | A control or an entry the role does not hold is not rendered, see AP-02. A control the role holds but cannot use at the moment is shown inactive and says why, see BR-63 |
| Codes copyable | Every identifier carries a copy control, see BR-34 |
| Verdicts as words | Passed, Failed and Unresolvable are written out and coloured, never shown by colour alone, see NFR-20 |

### 10.2 Global frame (SCR-01)

| Region | Content |
|---|---|
| Header, left | The product name GNOTHEIA AGENT. It returns the user to the start screen of the role |
| Header, centre | The global search field with the hint Search by Claim ID / Policy ID / Polycontext ID |
| Header, right | Explainability, the entry to the request list, for the roles that hold it. The gear icon with the administration menu, for the Administrator. The signed in user with the session date, and logout |
| Footer | The system status, the identifier of the current production model, the line Powered by Gratex International and the link to Documentation |

### 10.3 Claim records (SCR-02)

| Region | Content |
|---|---|
| Filter bar | Claim ID, Policy ID, Date from and Date to, with Clear |
| Table Claim records | One row per claim with the columns Claim ID, Policy ID, Current version, Creation date, Status and Detail. Ordered by creation date, newest first. Claim ID, Policy ID and Creation date can be sorted |
| Table footer | The page size, twenty five rows by default, the page navigation and Refresh |

The Claim Assessor and the Fraud Specialist land on this screen after sign in. The list carries no marker of a fraud evaluation, see BR-76.

### 10.4 Claim detail (SCR-03)

The claim detail is one page read from top to bottom. Without a fraud evaluation, and for every role other than the Fraud Specialist, it has the following order.

| Order | Section | Content |
|---|---|---|
| 1 | Claim header | Claim ID with the Policy ID below it and the chip Explainability with the number of requests the user may see, as a link to the filtered request list. On the right the actions Explain, Save as, Fraud evaluation and Evaluate, each rendered only for the roles that hold it |
| 2 | Evaluation context | Version / Evaluation as two badges, the date as of which the data is valid, the evaluation date, the trace identifier with a copy control, the model with an information control that opens the model inference environment, the prompt template and the rule set |
| 3 | AI recommendation | The permanent notice, the counts Total rules, Passed, Failed and Unresolvable side by side, and the parts Summary, Missing information and Recommendations |
| 4 | Claim details and Policy details | Two cards side by side. Claim details carry Claimant, Date of loss, Date reported, Loss event, Loss summary and Damage description. Policy details carry Product, Status at loss, Coverage from and Coverage to |
| 5 | Polycontext version documents | Collapsed, with the number of documents. Each document with its file name, type, filing time and extracted attributes, and Show more, which opens the document view |
| 6 | Rules evaluation | Collapsed, with a badge of passed rules out of all rules. When opened, the filter chips All, Failed, Passed and Unresolvable with their counts, then each rule with its identifier, its requirement, its verdict and its numbered reasoning entries |
| 7 | HITL feedback | Collapsed, with the number of comments. The comments with their reviewer, reasons, version, evaluation and time, the filter by reason, and the entry Add HITL comment in two steps, 1. Classify reason with 1 to 3 required and 2. Comment notes, confirmed by Send and evaluate |
| 8 | Evaluation history of polycontext version | Collapsed. The runs of the displayed version with their execution number, time and who started them, and Refresh. Selecting a run loads it |
| 9 | Polycontext version history | Collapsed. The versions of the claim with their code and order, time, name, channel, number of documents, number of evaluations and status. Selecting a version loads it |

**Claim detail of the Fraud Specialist.** Once a fraud evaluation of the displayed version has been started, a tab row appears under the claim header, with Assessment and Fraud evaluation on the left and the displayed version on the right, for example Polycontext version 3 of 3 · PCV-26-00007309. The detail opens on the Assessment tab. In both tabs the sections that belong to an evaluation come directly under the tab row, and the shared sections follow. In the claim header of the Fraud Specialist Save as and Evaluate are not rendered, and Explain is rendered only while the Fraud evaluation tab is displayed. In the Assessment tab the HITL feedback is read only.

| Order | Section in the Fraud evaluation tab | Content |
|---|---|---|
| 1 | Claim header | Claim ID, Policy ID, the chip Explainability with the number of the user's own requests of the claim, and the actions Explain and Fraud evaluation |
| 2 | Tab row | Fraud evaluation active, the displayed version on the right |
| 3 | Fraud evaluation context | Download and the status Completed or Completed with warnings on the right of the heading. Under it the version line, for example Evaluated on polycontext version 3 (PCV-26-00007309), the latest version of the claim, with its 11 documents. Then Version / Fraud evaluation as two badges, Data as of, Evaluation date, Started by, the model with its information control, Prompt template, Rule set with the number of rules, for example Fraud indicators · 18 rules, and Trace ID |
| 4 | Fraud indicators | The label Fraud indicators with the fixed notice beside it. The counts Total rules, Passed with indicator not present, Failed with indicator present and Unresolvable with cannot be checked. Then Summary, Missing information and Recommendations |
| 5 | Fraud rules evaluation | Collapsed, with a badge with the number of failed rules, for example 3 / 18 Failed. When opened, the filter chips All, Failed, Passed and Unresolvable with their counts, and a table with the columns Rule, Requirement, Verdict and Reasoning, the rules listed by business identifier |
| 6 | Claim details and Policy details | Shared with the Assessment tab |
| 7 | Polycontext version documents | Shared with the Assessment tab |
| 8 | Polycontext version history | Shared with the Assessment tab. Selecting another version loads its fraud evaluation, or shows no tabs if it has none |

**States of the Fraud evaluation tab and of the action.**

| State | What the user sees |
|---|---|
| No fraud evaluation on the version | No tab row, the detail looks as above. The Fraud evaluation action is active |
| Running | The tab shows a running marker with Running on version 3, when the run started and who started it, and that the user may leave the claim. The action is inactive and reads Fraud evaluation running |
| Failed | The tab shows the error with its time, what is known about the cause and the trace identifier, and the action Run fraud evaluation again. The action in the header is active |
| Completed | The tab shows the result as described above. The action is inactive and its tooltip says that the version already has a fraud evaluation |
| No fraud rule applies | After the action is chosen, the message No active fraud rule applies to this claim, so a fraud evaluation cannot be run. Nothing runs and no tab row appears |

### 10.5 Model inference environment (SCR-04)

A modal window over the claim detail, opened from the information control beside the model. It carries the execution number and the time of the run. The first level shows six lines, Model, Deployment, Repeatable, Input, Output and Run, each a plain statement with the supporting figures under it. Show more (audit detail) opens the second level with the groups model identity, deployment, runtime configuration, request parameters, model limits and capabilities and the record of the run, each with an advisory note where a value and the conditions of the run do not agree. Closing the window returns the user to the claim detail. Opened from the fraud evaluation context, it shows the values of the fraud run.

### 10.6 Document view (SCR-05)

A modal window over the claim detail, opened with Show more on a document. On one side the identity of the document, its type, its filing dates and its extracted attributes, with the capture time and the place of a photograph in readable form. On the other side the content of the document. The window offers the download of the file and closes back to the documents section.

### 10.7 Reason selection (SCR-06)

A dialog opened from Select reasons in the HITL feedback entry. The reasons are grouped as Documents, Rules, Data and context, Output and Other, each entry with its label and its code. A counter states how many of the three permitted reasons are selected. Nothing is selected when the dialog opens. A reason from Other makes the written description mandatory.

### 10.8 Explanation request entry (SCR-07)

A dialog opened with Explain in the claim header. It names the evaluation the request will be bound to, a fraud evaluation where it is opened from the Fraud evaluation tab, and offers one text field for the question with an example in the hint. Cancel closes it without a request and Submit request creates it. After the request is created, the confirmation Explain request created offers View in Explainability, which opens the new request.

### 10.9 Explanation request list (SCR-08)

| Region | Content |
|---|---|
| Heading | Explainability, with the line Explanation requests generated for polycontext evaluations |
| Filter bar | Claim ID, Status, Date from and Date to, with Clear. For the Explainability Analyst also Type. A claim number passed from the claim detail is shown as a filter and can be cleared |
| Table Explanation requests | The columns Request, Claim, Version, Type, Raised, Requester, Status and Resolved. A fraud request carries Fraud in the Type column. The table shows only the requests the role may see, see SR-27 |
| Table footer | Page navigation and Refresh |

### 10.10 Explanation request detail (SCR-09)

| Region | Content |
|---|---|
| Heading | Detail, with the line Explanation request analysis, requester intent, and evidence results |
| Request details | Expl. ID, the type, the status with the transitions available at the step beside it, the polycontext version with its order, Go to Polycontext, Created and Claim ID. For a fraud request Go to Polycontext opens the Fraud evaluation tab, see SR-56 |
| Requester | The question as written, the requester and the time, with Copy |
| Explanation results | The comment field with Save comment, the area Attach explainability document with Click or drag file to attach and the accepted formats PDF, DOCX, MD and JSON up to 25 MB, the staged files with Remove and Upload files, and the attached document list with File name, File size, Uploaded and Download. Before the explanation is started the section is read only and says Choose Start explanation to begin recording the result |

### 10.11 Rules and data management (SCR-10 to SCR-13)

The administration workspace has the heading Rules & Data Management, with the line Search, filter, and manage business rules across all products, and three tabs, Rules management, Reference data and HITL Reasons.

| Screen | Region | Content |
|---|---|---|
| SCR-10 Rules management | Filter bar | Search in rule text, Product code, Coverage, Insured subject and Rule set, with Clear and Search. Rule set is empty by default |
| | Table Rules catalog | Each rule with its identifier, a preview of the rule text, the product code, the rule set and the date from which it is valid, and the Edit action. Above the table Create new rule and Refresh |
| SCR-11 Rule detail | Categorization | Rule set as the first field, then Product code, Coverage, Insured subject, Risk group and Risk |
| | Source & context | Rule text, Valid from, Valid to, Source document, Business Id, Gate and Status |
| | Action | Edit and Deactivate on an active version, nothing on a historical or deactivated one |
| SCR-12 Reference data | Catalog list | The catalogs Product code, Coverage, Insured subject, Risk group, Risk and Rule set, searchable with Search catalogs |
| | Items | The items of the selected catalog with their code, name, type and Disabled flag, searchable with Search Items, and Add new item |
| SCR-13 HITL reasons | Heading | HITL Feedback Reasons, with the line Manage Feedback Reason Codes |
| | Filter bar | Search in reasons, Group and Status, with Clear and Search |
| | Table Reason Taxonomy Catalog | Each reason with its code, group, label, help text and status. Above the table Create new reason and Refresh |

---

## 11. Business rules catalogue

The rules are defined where they arise and are indexed here.

| ID | Rule | Defined in |
|---|---|---|
| BR-01 | A new version is created by documents, not by evaluation | 6.1 |
| BR-02 | Versions are cumulative | 6.1 |
| BR-03 | A version may be evaluated more than once and earlier runs are retained | 6.1 |
| BR-04 | The application does not invent claim identifiers | 6.3 |
| BR-05 | Claim and policy attributes are current on the claim and retained as used with each evaluation | 6.3 |
| BR-06 | A version is presented by a readable code | 6.6 |
| BR-07 | The documents of a version are the documents as received | 6.6 |
| BR-08 | Extracted document attributes are presented with the document | 6.7 |
| BR-09 | Reduction of a document before processing is disclosed | 6.7 |
| BR-10 | Provenance is recorded with the evaluation, never read from current configuration | 6.8 |
| BR-11 | Immutable input is checked on return and a divergence is disclosed | 6.8 |
| BR-12 | The inference environment is presented at two levels | 6.9 |
| BR-13 | A discrepancy between a recorded value and the run is stated | 6.9 |
| BR-14 | Credentials and tokens are never recorded or presented | 6.9 |
| BR-15 | The deployment address appears only at the audit level | 6.9 |
| BR-16 | No single summarising verdict, score or status badge | 6.10 |
| BR-17 | Unresolvable is not a weaker failure and is never aggregated with failed | 6.11 |
| BR-18 | Missing information is derived from the unresolved rules | 6.11 |
| BR-19 | Scoping attributes are single valued and optional | 6.12 |
| BR-20 | Each saved change to an active rule creates a new version | 6.12 |
| BR-21 | One active version per rule at a time | 6.12 |
| BR-22 | The rule set used is recorded with the evaluation | 6.12 |
| BR-23 | An observation carries one to three reasons | 6.13 |
| BR-24 | The stored value is the reason code | 6.13 |
| BR-25 | A reason is deactivated, never deleted | 6.13 |
| BR-26 | The code of a reason is fixed at creation | 6.13 |
| BR-27 | Reasons are never pre selected or filtered by the claim | 6.13 |
| BR-28 | An explanation request is bound to one evaluation | 6.14 |
| BR-29 | A request requires a stated question | 6.14 |
| BR-30 | The question is immutable once submitted | 6.14 |
| BR-31 | A request cannot be completed without a comment and an attachment, which are then immutable | 6.14 |
| BR-66 | A request cannot be cancelled without a reason, which is then immutable | 6.14 |
| BR-67 | The result is saved while in progress and shown to the requester once completed | 6.14 |
| BR-32 | Reference data catalogues are independent tags | 6.15 |
| BR-33 | Synchronized reference items are read only | 6.15 |
| BR-65 | Rule gate and source document are fixed lists | 6.15 |
| BR-34 | Every presented identifier is copyable | 6.16 |
| BR-70 | A version is shown by its code followed by its order | 6.16 |
| BR-35 | A version is created when material arrives | 7.2 |
| BR-36 | Claim and policy metadata arrive with the first handover and thereafter only on change | 7.2 |
| BR-37 | A version with a document that cannot be extracted is quarantined and stays visible | 7.2 |
| BR-38 | A rule is selected when every attribute it carries matches | 7.3 |
| BR-39 | Selection uses the intersection of covered and damaged subjects | 7.3 |
| BR-40 | A rule enters the selection once | 7.3 |
| BR-41 | Only the active and valid version of a rule is selected | 7.3 |
| BR-42 | The selected set is recorded with the evaluation | 7.3 |
| BR-43 | Evaluation is voluntary and its absence never blocks handling | 7.4 |
| BR-44 | Exactly one observation reaches the model at a time | 7.4 |
| BR-45 | A failed evaluation is visible as failed | 7.4 |
| BR-46 | No step in the application ends in an automated outcome | 7.5 |
| BR-47 | The evidence behind any statement is reachable without leaving the claim | 7.5 |
| BR-48 | The displayed version and evaluation are unambiguous at all times | 7.5 |
| BR-49 | Recording an observation starts an evaluation and the action says so | 7.6 |
| BR-50 | An observation is stored with the run and the wording it concerns | 7.6 |
| BR-51 | Observations do not carry forward to a new version | 7.6 |
| BR-52 | All observations remain visible | 7.6 |
| BR-53 | Feedback is not a decision and not a closure | 7.6 |
| BR-54 | Status changes through named transitions only | 7.7 |
| BR-55 | Only the analyst changes a request status or writes its result | 7.7 |
| BR-56 | Every status change is retained with author and time | 7.7 |
| BR-57 | Attachments are served in isolation and executable formats are refused | 7.7 |
| BR-58 | Active versions may be edited | 7.8 |
| BR-59 | The previous active version moves to history | 7.8 |
| BR-60 | Superseded active versions are retained | 7.8 |
| BR-61 | Every change to rules and to the catalogue is logged | 7.8 |
| BR-62 | States are named in business language | 7.10 |
| BR-63 | An action that would fail is not offered | 7.10 |
| BR-64 | Scoping attributes are independent of one another | 6.12 |
| BR-68 | A rule is deactivated, never deleted, and deactivation is final | 6.12 |
| BR-69 | Reference data items are disabled, never deleted | 6.15 |
| BR-71 | Every rule belongs to exactly one rule set | 6.12 |
| BR-72 | The fraud result is stored and shown apart from the assessment | 6.17 |
| BR-73 | No score, probability or overall verdict on a fraud evaluation | 6.17 |
| BR-74 | The fraud tab always shows the fixed notice | 6.17 |
| BR-75 | The fraud result leaves the application only as an explanation or as the download in BR-88 | 6.17 |
| BR-76 | No fraud marker in the list, the search or the header | 6.17 |
| BR-77 | No indicator rests on a protected characteristic or a proxy for one | 6.17 |
| BR-78 | Provenance is retained with every fraud evaluation | 6.17 |
| BR-79 | At most one completed fraud evaluation per version | 6.17 |
| BR-80 | The fraud input is stored as submitted and never changed by the response | 6.17 |
| BR-81 | Each kind of evaluation selects only its own rule set | 7.3 |
| BR-82 | A fraud evaluation is started only by the Fraud Specialist | 7.9 |
| BR-83 | A fraud evaluation changes no version state and blocks no standard evaluation | 7.9 |
| BR-84 | No fraud evaluation without an applicable fraud rule | 7.9 |
| BR-85 | The fraud input carries no standard result and no HITL note | 7.9 |
| BR-86 | A request on a fraud evaluation is a fraud request, raised by the Fraud Specialist | 6.14 |
| BR-87 | A fraud request is seen only by its requester and the Explainability Analyst | 6.14 |
| BR-88 | The Fraud Specialist may download a completed fraud evaluation as a JSON file | 6.17 |

---

## 12. Output wording and the recommendation boundary

### 12.1 Principle

The application does not decide claims. It presents an assessment and a recommendation, and the decision is taken by the claims handler and recorded in the insurer's claim system. This chapter is binding rather than editorial, because the wording of the outputs is part of how the position of the system is established and defended.

### 12.2 The permanent notice

| ID | Requirement |
|---|---|
| WR-01 | A notice MUST accompany the recommendation stating that it is a recommendation and not a decision and that the claim is decided by the claims handler and recorded in the claim system |
| WR-02 | The notice MUST always be visible, MUST NOT be editable and MUST NOT be dismissible |
| WR-03 | The notice MUST accompany the recommendation in every output that leaves the application |

### 12.3 Wording rules

| ID | Requirement |
|---|---|
| WR-04 | A result MUST NOT be stated as an accomplished fact. Wordings such as claim approved, claim rejected or payment authorised MUST NOT be used |
| WR-05 | Where an output carries a summarising statement, it MUST begin with the word Recommended and MUST name what is being recommended |
| WR-06 | Passive constructions implying that the system acted MUST be avoided |
| WR-07 | Entries in the recommendations list are instructions addressed to the handler and MAY remain in the imperative |
| WR-08 | The assessment MUST NOT carry a status badge, a score or a confidence figure presented as a verdict, see BR-16 |

### 12.4 Mandatory labels

| Element | Required wording |
|---|---|
| The assessment card | AI recommendation |
| The counts | Total rules, Passed, Failed, Unresolvable |
| The three parts of the result | Summary, Missing information, Recommendations |
| The action that records feedback and evaluates | Wording that states both consequences, so that the user knows an evaluation follows |
| The record produced for the claim file | Wording that identifies it as a record of an assessment and not as a decision document |
| The fraud result card | Fraud indicators |
| The counts of the fraud result | Total rules, Passed, Failed, Unresolvable, with the explanations indicator not present, indicator present and cannot be checked |
| The action that starts a fraud evaluation | Fraud evaluation |
| The action that downloads the fraud result | Download |

### 12.5 Language

| ID | Requirement |
|---|---|
| WR-09 | The interface, the reference data, the feedback catalogue and the generated recommendations MUST be in English |
| WR-10 | The original text of a rule is a verbatim quotation from a source document and MUST stay in the language of that document |

### 12.6 Fraud evaluation wording

A fraud indicator is a reason to look closer. A false accusation harms an honest claimant and the insurer, so the wording of the fraud result is held to stricter rules than the assessment.

| ID | Requirement |
|---|---|
| WR-11 | The Fraud evaluation tab MUST show this notice above the result, always visible, not editable and not dismissible: "Fraud indicators point to circumstances that deserve a closer look. They are not a finding of fraud and must not be the only basis of any decision about the claim. Failed means the indicator is present in the file. Unresolvable means the file does not yet allow it to be checked." |
| WR-12 | The reasoning of a fraud rule MUST be written in neutral, factual language that does not accuse the claimant |
| WR-13 | The recommendations of a fraud evaluation MUST be verification steps, for example to request the police confirmation. They MUST NOT be conclusions such as reject the claim or the claim is fraudulent |
| WR-14 | The fraud result MUST NOT combine indicators into an overall statement about the honesty of the claimant |

---

## 13. Traceability and audit

### 13.1 What has to be reconstructable

For any assessment, at any later point, the following MUST be answerable from the record.

| Question | Where the answer comes from |
|---|---|
| Which claim and which state of its file was assessed | The version and its documents |
| Which rules were applied | The applied rules log of the evaluation |
| What instruction was given to the model | The prompt recorded with the evaluation |
| What exactly was submitted | The input recorded with the evaluation |
| What the model returned | The response recorded with the evaluation |
| Under what conditions | The inference environment recorded with the evaluation |
| Whether the input came back unchanged | The validation differences recorded with the evaluation |
| Who looked at it and what they observed | The feedback recorded against the evaluation |
| Where the processing is in the system log | The trace identifier |

### 13.2 Requirements

| ID | Requirement |
|---|---|
| TR-01 | Every evaluation MUST record the trace identifier, the model, the rule set, the prompt template and the inference environment with which it ran |
| TR-02 | These values MUST be bound to the evaluation and MUST NOT be read from current configuration when a past assessment is displayed |
| TR-03 | The trace identifier MUST be presented in the claim detail and MUST be copyable |
| TR-04 | Every change of state MUST be recorded with its author and the time it happened |
| TR-05 | Every change to the rule base and to the feedback catalogue MUST be logged with the author, the time, the field and the values before and after |
| TR-06 | An evaluation, once recorded, MUST NOT be altered. A further assessment is a further evaluation |
| TR-07 | Recorded feedback MUST NOT be altered or deleted. A correction is a further observation |

### 13.3 Observability

| ID | Requirement |
|---|---|
| TR-08 | A displayed assessment MUST be tied to the processing that produced it by a trace identifier that is usable in the observability platform without further translation |
| TR-09 | The identifier presented to the user MUST be the identifier the support engineer searches on. Two different identifiers for the same run are not acceptable |
| TR-10 | Every evaluation metric of the processor MUST carry the evaluation type, so that fraud evaluations are counted apart from the assessment in the observability platform |

---

## 14. Non functional requirements

### 14.1 Security and access

| ID | Requirement |
|---|---|
| NFR-01 | Authentication and session management MUST be handled by the central identity provider using OpenID Connect, so that every action is attributable |
| NFR-02 | Every restriction enforced in the interface MUST be enforced equally at the service layer. The interface MUST NOT be the only place a rule holds |
| NFR-03 | A user MUST NOT be able to reach a record their role does not permit by manipulating a link |
| NFR-04 | Documents and attachments MUST be served in a way that isolates them from the application session, and MUST be delivered as downloads rather than rendered inside the application |
| NFR-05 | Formats that execute in the browser MUST NOT be accepted as attachments |
| NFR-06 | Credentials, tokens and authorization headers MUST NOT be recorded, logged or presented anywhere in the application |

### 14.2 Data protection

| ID | Requirement |
|---|---|
| NFR-07 | The application MUST present only the claim data needed for assessment. It MUST NOT introduce further personal data of its own |
| NFR-08 | Personal data MUST NOT be placed in URLs, query strings or log messages |
| NFR-09 | The record produced for the claim file MUST NOT contain internal addresses or infrastructure detail, see BR-15 |
| NFR-10 | Retention of evaluations, feedback and explanation requests MUST follow the retention policy agreed with the insurer, and MUST be long enough to satisfy the reconstructability requirements in chapter 13 |

### 14.3 Performance and volume

| ID | Requirement | Target |
|---|---|---|
| NFR-11 | Opening the claim record list | Usable within two seconds under normal load |
| NFR-12 | Opening a claim detail with its assessment | Usable within three seconds |
| NFR-13 | Opening a document | Content presented within five seconds for a document of ordinary size |
| NFR-14 | A claim detail with several hundred rule verdicts | Remains usable, with the volume sections collapsed by default |
| NFR-15 | An evaluation run, standard or fraud | Asynchronous. The application MUST NOT hold the user while it runs and MUST make the result available on return |

### 14.4 Availability and resilience

| ID | Requirement |
|---|---|
| NFR-16 | The application MUST remain usable for reading when the evaluation path is unavailable. An assessment already recorded does not depend on the model being reachable |
| NFR-17 | A failure in a dependency MUST be stated in business terms. A technical error message MUST NOT be presented as the only explanation |
| NFR-18 | A failed evaluation MUST be recoverable by repeating it, and the repetition MUST be visible as a further run rather than as a correction of the first |

### 14.5 Interface states

| State | Requirement |
|---|---|
| Loading | The application states what is being loaded rather than presenting an empty surface |
| Empty | The application states why a section is empty, distinguishing nothing recorded from not yet evaluated |
| Partial | Where one section fails to load, the rest of the screen remains usable and the failing section states its own failure |
| Running | Where an evaluation is running, the application states it and does not present the previous assessment as current |
| Denied | Where access is refused, the application states that the record is not available to this user and does not disclose its existence |

### 14.6 Usability and accessibility

| ID | Requirement |
|---|---|
| NFR-19 | The application is used all day by professionals. Keyboard operation of the list, the search and the detail MUST be possible without the mouse |
| NFR-20 | Colour MUST NOT be the only carrier of meaning. A verdict MUST be readable as a word as well as a colour |
| NFR-21 | Contrast and text size MUST meet the accessibility standard agreed with the insurer |
| NFR-22 | The application MUST be usable on the screen sizes used in claim handling, which are desktop sized. A mobile layout is not required |

### 14.7 Maintainability and operations

| ID | Requirement |
|---|---|
| NFR-23 | Reference data, the rule base and the feedback catalogue MUST be maintainable by the business without a release |
| NFR-24 | The model, the prompt template and the evaluation configuration MUST be changeable without a change to the application |
| NFR-25 | The application MUST emit the telemetry needed to answer how often each capability is used, because the success measures in 2.5 depend on it |

---

## 15. Acceptance criteria

The criteria below are the conditions under which the delivered application is accepted. They are written so that each can be demonstrated.

### 15.1 Core behaviour

| ID | Criterion |
|---|---|
| AC-01 | An adjuster can find a claim in the list, can reach a particular version by direct search, and can open its assessment |
| AC-02 | The claim detail states unambiguously which version and which evaluation is displayed |
| AC-03 | The assessment presents the rules summary, the findings, the missing information and the recommendations, and carries no single summarising verdict |
| AC-04 | The permanent notice is present, is not editable and is not dismissible |
| AC-05 | Every rule presented carries its requirement, its verdict and the reasoning behind the verdict |
| AC-06 | Unresolved rules are counted separately from failed rules everywhere they appear |
| AC-07 | The documents of the version are listed as received, cumulatively from the first version up to the displayed one under BR-02, with their extracted attributes, and their content can be opened |
| AC-08 | The provenance of the assessment is presented and matches what was recorded with the evaluation, demonstrated by displaying an assessment produced under an earlier configuration |
| AC-09 | The inference environment opens at two levels and the deployment address appears only at the audit level |
| AC-10 | An evaluation can be triggered, runs asynchronously and produces a further evaluation without creating a new version |

### 15.2 Feedback

| ID | Criterion |
|---|---|
| AC-11 | An observation cannot be recorded without a text and without at least one reason, and no more than three reasons can be selected |
| AC-12 | Recording an observation starts an evaluation of the same version, and the action stated this before it was taken |
| AC-13 | The observation is stored with the version, the evaluation and the wording of the recommendation it concerns |
| AC-14 | Exactly one observation, being the most recent on the version, reaches the model, demonstrated on a version carrying two observations |
| AC-15 | All observations remain visible in the claim detail and can be filtered by reason |
| AC-16 | An earlier observation can be copied into a new one |

### 15.3 Explanation path

| ID | Criterion |
|---|---|
| AC-17 | A request cannot be created without a stated question, and the question cannot be edited afterwards by anyone |
| AC-18 | A request is bound to one evaluation, demonstrated by raising requests on two runs of the same version |
| AC-19 | A Claim Assessor sees only their own requests, demonstrated by attempting to open another user's request directly |
| AC-20 | A request cannot be completed without an attached result, and the result is immutable once completed |
| AC-21 | Every status change is retained with its author and the time |
| AC-21a | A Fraud Specialist can raise an explanation request only on a fraud evaluation, and the request carries the type Fraud |
| AC-21b | A fraud request is visible to the Fraud Specialist who raised it and to the Explainability Analyst only, demonstrated by opening it directly as a Claim Assessor, and it is counted in the claim header only for those two |
| AC-21c | From a fraud request the Explainability Analyst reaches the fraud evaluation it concerns, and the attached explanation carries the fixed fraud notice |

### 15.4 Administration

| ID | Criterion |
|---|---|
| AC-22 | A rule can be created, is active once saved, and can be found again by search and by filter |
| AC-22a | A rule can be saved with any combination of product, coverage, insured subject, risk group and risk, including none, and the risk group is chosen in the categorization |
| AC-23 | Saving a change to an active rule creates a new active version and moves the previous version to history, where it remains readable |
| AC-24 | Only one active version of a rule exists at any time |
| AC-24a | A deactivated rule cannot be deactivated without a reason, is no longer selected for evaluations, offers no further action, keeps its reason, and cannot be deleted |
| AC-25 | A synchronized reference item cannot be edited or deleted |
| AC-25a | Every scoping catalogue, risk group included, can be opened in Reference Data. Its items carry a code, a name and a Disabled flag, cannot be deleted, and a disabled item is not offered when a rule is defined |
| AC-26 | A reason cannot be deleted and its code cannot be changed, and a reason deactivated while in use leaves the feedback recorded against it unchanged and attributable |
| AC-26a | A rule cannot be saved without a rule set, a new rule defaults to Claim assessment, the catalogue can be filtered by rule set, and the catalogue Rule set can be opened in Reference Data |

### 15.5 Rule selection

| ID | Criterion |
|---|---|
| AC-27 | For a reference claim with a known context, the selected rule set matches the set computed by hand from the rule base |
| AC-28 | No rule appears twice in the selection, whatever the number of coverages and subjects that match it |
| AC-29 | The selection uses the intersection of covered and damaged subjects, demonstrated on a claim where a covered subject was not damaged |
| AC-30 | The selected set is recorded with the evaluation and is contained in the saved record |
| AC-30a | A fraud rule never enters a standard or simple evaluation, and a rule of the set Claim assessment never enters a fraud evaluation |
| AC-30b | A fraud rule that carries a risk is selected only for a claim with that risk, and a fraud rule without a risk is selected for every claim |

### 15.6 Access and audit

| ID | Criterion |
|---|---|
| AC-31 | A capability a role does not hold is not rendered and is refused by the service when called directly |
| AC-32 | Every state changing action is attributable to an authenticated user and carries the time it happened |
| AC-33 | An assessment made under an earlier configuration is displayed with that configuration and not with the current one |
| AC-34 | The trace identifier presented in the claim detail locates the run in the observability platform without translation |
| AC-34a | Only the Fraud Specialist can start or read a fraud evaluation. The Claim Assessor, the Administrator and the Explainability Analyst are refused by the service when they call it directly, and their claim detail shows no trace of a fraud evaluation |

### 15.7 Fraud evaluation

| ID | Criterion |
|---|---|
| AC-35 | A fraud evaluation can be started only on a version that is ready to evaluate or evaluated, not twice at a time and not on a version that already has a completed one |
| AC-36 | A fraud evaluation leaves the processing state of the version and its standard evaluations unchanged, and a standard evaluation can run while it runs |
| AC-37 | Where no fraud rule applies, the application states it and nothing runs |
| AC-38 | A failed fraud evaluation is shown with its error and trace identifier and can be run again |
| AC-39 | A new version shows no tabs until its own fraud evaluation is started, and the fraud evaluation of an earlier version opens through the version history |
| AC-40 | The input of a fraud evaluation contains no result of a standard evaluation and no HITL note |
| AC-41 | After a standard and a fraud evaluation of the same version, no verdict, count, summary, missing information or recommendation of one appears in the other |
| AC-42 | A response that changes its copy of the input or leaves a rule out ends as completed with warnings, and the stored input and the claim detail stay unchanged |
| AC-43 | The provenance and the trace identifier are recorded with the fraud evaluation, and the observability platform counts it with the evaluation type fraud |
| AC-44 | The saved assessment record contains no fraud content, and no fraud marker appears in the claim list, in search or in the header |
| AC-45 | The fixed notice is present in the Fraud evaluation tab and no wording of the result accuses the claimant |
| AC-46 | The Fraud Specialist can download a completed fraud evaluation as a JSON file named as BR-88 states. The file carries the fixed fraud notice and the permanent notice and contains no submitted input, no prompt and no deployment address, and no other role can download it, also when calling the service directly |
| AC-47 | The rule evaluation and the fraud rules evaluation are collapsed when the detail opens, and their filter by verdict shows only the rules with the chosen verdict, with the counts on the chips matching the counts of the result |

---

## 16. Risks and open questions

### 16.1 Risks

| ID | Risk | Effect | Response |
|---|---|---|---|
| RI-01 | The rule base is incomplete or outdated | Assessments cover the wrong set of obligations and the adjuster cannot tell | Business ownership of the rule base, versioning, and the applied rules log recorded with every evaluation |
| RI-02 | Reference data are misconfigured, or a rule is tagged with a combination that no claim carries | Rules are omitted or wrongly included, silently | The catalogues are deliberately independent, so the combination on each rule is the administrator's decision. Guidance on scoping in the user guide, and the rule selection acceptance criteria in 15.5 |
| RI-03 | The adjuster accepts the assessment without inspecting it | The human in the loop becomes nominal and the regulatory position is weakened | No single verdict, counts presented separately, reasoning reachable for every rule, and usage telemetry to detect the pattern |
| RI-04 | Unresolvable is read as a negative verdict | The assessment is misinterpreted and claims are handled on a false basis | Separate counts, explicit definition in the interface, and derivation of the missing information list from the unresolved rules |
| RI-05 | Feedback is not recorded | The quality signal does not exist and the model cannot be improved | Feedback kept voluntary but low effort, classification kept short, and SM-03 monitored |
| RI-06 | Feedback is recorded but is unusable statistically | Failure modes cannot be counted | Mandatory classification, stable codes, and a catalogue the business can extend |
| RI-07 | The model or the proxy is unavailable | Assessments cannot be produced | Reading remains available, evaluation is voluntary, and a failed run is visible and repeatable |
| RI-08 | Document extraction quality is poor | The assessment rests on a faulty reading of the evidence | Extracted attributes presented with the document, reduction disclosed, and a dedicated feedback group for document failures |
| RI-09 | Volume in the claim detail overwhelms the adjuster | The screen is abandoned | Volume sections collapsed with their counts visible, and verdict filtering in the rule list |
| RI-10 | The record produced for the claim file is treated as a decision document | The boundary of the system is misunderstood outside the application | Permanent notice in every output and the wording rules in chapter 12 |
| RI-11 | A reason is deactivated without knowing how much feedback refers to it | The administrator withdraws a reason that the statistics depend on, and the catalogue loses a category that was actually in use | The usage count is not presented, see SR-41. Nothing is lost, because BR-25 deactivates rather than deletes and BR-24 keeps the stored code stable, so recorded feedback remains attributable and a withdrawal is reversible. The catalogue is small enough to be reviewed as a whole before a change |
| RI-12 | A fraud indicator is read as a finding of fraud | An honest claimant is treated as a suspect and the insurer bears the harm | Fixed notice in the tab, no score and no overall verdict, neutral reasoning and verification steps as recommendations, see 12.6 |
| RI-13 | A fraud result reaches people who should not see it or leaves the application | The claimant may be tipped off, and an indicator may follow a claim it no longer concerns | One role only, enforced by the service (AP-07), fraud requests seen only by their requester and the analyst (BR-87), no marker in the list or the header, nothing in the saved record (BR-75) |
| RI-14 | The model performs poorly on the fraud rules | Indicators are missed or raised without reason | The served model was not trained on the fraud rules. Its verdicts are compared with the expected results of synthetic test claims in a separate test scenario before the extension goes further, and the thresholds can be adjusted |
| RI-15 | A rule is saved in the wrong rule set | A fraud indicator appears among the claim handling findings, or a claim handling rule disappears from the assessment | Rule set mandatory and shown in the catalogue with a filter, a change of set versioned, and the selection criteria AC-30a and AC-30b |

### 16.2 Open questions

| ID | Question | Why it matters | Proposed answer |
|---|---|---|---|
| OPEN-01 | Should a version and an evaluation carry a human readable label in addition to a code | An adjuster speaks about the third version rather than about a code | Defer. Codes are unambiguous and labels can be added without a model change |
| OPEN-02 | Should a claim context carry an identifier of its own alongside the claim number | A source system may already supply one | No. The claim number is the identity. Introducing a second identifier creates two ways to refer to the same thing |
| OPEN-03 | Which retention period applies to evaluations and recorded feedback | Chapter 13 requires reconstructability and data protection requires minimization | To be agreed with the insurer before the pilot |
| OPEN-04 | Should the Administrator see explanation requests | The role maintains the catalogues and users and may be asked to help | Decided 10 December 2026: no. The Administrator has no access to explanation requests. They are seen by the Explainability Analyst, all of them, and by the requester, their own |
| OPEN-05 | Should rule selection ever apply a rule that scopes to a coverage the policy does not carry | A coverage scoped rule may still express a general obligation | No. A rule that does not match the context does not belong to the assessment. A general obligation is modelled as an unscoped rule |
| OPEN-06 | How is a claim handled where the policy context changed between two versions | The assessment of an earlier version used the earlier context | Resolved by BR-05. The claim carries the current values and each evaluation retains the values it used |
| OPEN-07 | Should the application offer a comparison of two evaluations side by side | Comparing runs is a recurring need, see UC-11 | Defer to a later stage. Sequential loading of runs satisfies the need at a lower cost |
| OPEN-08 | What happens to recorded feedback when a rule it refers to is retired | The observation refers to an obligation that no longer exists | The observation is retained unchanged. Retiring a rule does not rewrite the history of what was observed |
| OPEN-09 | May an explanation request concern a fraud evaluation, and who raises it | An explanation of a fraud verdict is need to know | Decided 10 December 2026: yes. The Fraud Specialist raises it on a fraud evaluation, the request carries the type Fraud and is seen only by that Fraud Specialist and the Explainability Analyst, see BR-86 and BR-87. Protocol 5 is to be aligned with this |

---

## Appendix A. HITL reason catalogue

The catalogue is maintained in the application and may change. The content below is the initial catalogue agreed with claims operations, which is the baseline for the delivery.

**Group Documents.** The observation concerns the documents of the claim or what was read from them.

| Code | Reason |
|---|---|
| `DOC_MISSING_NOT_FLAGGED` | A required document is missing and the evaluation did not say so |
| `DOC_MISSING_FALSE` | A document was reported missing although it is in the file |
| `DOC_TYPE_WRONG` | A document was classified as the wrong type |
| `DOC_CONTENT_MISREAD` | A value was read from a document incorrectly |

**Group Rules.** The observation concerns the rules applied or how they were evaluated.

| Code | Reason |
|---|---|
| `RULE_WRONG_APPLIED` | A rule was applied that does not belong to this claim context |
| `RULE_RESULT_WRONG` | A rule was evaluated against the evidence incorrectly |
| `RULE_UNRESOLVABLE_SOLVABLE` | A rule was marked unresolvable although the file contains what is needed to decide it |
| `RULE_MISSING` | An applicable rule is absent from the evaluation |

**Group Data and context.** The observation concerns the data the system worked with.

| Code | Reason |
|---|---|
| `META_MISMATCH` | System metadata contradicts the documents |
| `POLICY_CONTEXT_WRONG` | The wrong policy context was used |
| `CONTEXT_OUTSIDE_DATA` | A decisive fact lies outside the data available to the system |

**Group Output.** The observation concerns the recommendation itself.

| Code | Reason |
|---|---|
| `REC_UNSUPPORTED` | The conclusion does not follow from the findings |
| `REASONING_WRONG_SOURCE` | The reasoning cites a source that does not support it |
| `REC_UNCLEAR` | The recommendation is unclear or unusable |

**Group Other.**

| Code | Reason |
|---|---|
| `OTHER` | None of the above applies. A written description is required |

The grouping routes an observation to the part of the pipeline it concerns, being document extraction, the rule repository, source system integration or model output, and it makes the volume of each failure mode measurable over time.

---

## Appendix B. Reference data baseline

The baseline for the pilot covers two property products. The catalogues are maintained in the application and grow with the scope.

| Catalogue | Baseline content |
|---|---|
| Product | Property Building Insurance and Property Household Insurance |
| Coverage | One coverage per product |
| Insured subject | Ten subjects, covering buildings, flats, household contents, outbuildings and the expense categories that policies treat as insured subjects |
| Risk group | Five groups, being fire, water, theft, natural and additional |
| Risk | Twenty one risks |
| Rule set | Claim assessment, the default for every rule, and fraud indicators |
| Rule gate | First notification of loss, claim registration, claim assessment and fraud indication |
| Source document | The product condition documents from which the rules were extracted, and the GNOTHEIA fraud indicator catalogue for the fraud rules |
| Evaluation type | Standard, simple, human in the loop and fraud |
| Evaluation status | Completed successfully, completed with warnings, failed on the client side, failed on the server side, failed and will be retried |
| Source channel | The channels through which claim material reaches the system |

---

## Appendix C. Glossary

| Term | Meaning |
|---|---|
| POLYCONTEXT | The structured claim context assembled inside the GNOTHEIA boundary, consisting of claim and policy metadata, the normalized claim documents, the applicable rules and the evaluation and review state. One claim has one POLYCONTEXT |
| POLYCONTEXT version | The state of that context at the point at which a given set of documents was available. Created by new documents, cumulative over earlier versions |
| Evaluation | One assessment of one version by the model. A version may have several, each with its own execution number and its own context |
| POLYCONTEXT journal | The auditable record consisting of the assessment, the evidence, the context, the version history and the recorded feedback |
| SBVR rule | A business rule stated in Semantics of Business Vocabulary and Business Rules form, derived from product conditions or legislation, evaluated one at a time |
| Gate | The point in claim handling at which a rule is evaluated |
| Verdict | The outcome of one rule against one claim context, being passed, failed or unresolvable |
| HITL | Human in the loop, the principle that a human inspects and closes an AI supported assessment |
| HITL reason | A coded classification of why a handler recorded an observation |
| Inference environment | The runtime parameters and deployment specifications recorded with an evaluation |
| Explainability | The explanation of how the model reached a recommendation. The application registers the request and holds the result. The explanation itself is prepared outside the application |
| Explanation request | A registered request for such an explanation, bound to one evaluation |
| Trace identifier | The identifier tying a displayed assessment to the processing run that produced it |
| Claim Assessor | The claims adjuster, the primary user of the application |
| Explainability Analyst | The role that answers explanation requests |
| Fraud Specialist | The role that starts and reads fraud evaluations |
| Rule set | The set a rule belongs to, claim assessment or fraud indicators. It decides which kind of evaluation selects the rule |
| Fraud evaluation | A separate evaluation of a version against the fraud indicator rules, shown only to the Fraud Specialist |
| Fraud indicator | A circumstance in the file that deserves a closer look. It is not a finding of fraud |
| Fraud request | An explanation request bound to a fraud evaluation, seen only by the Fraud Specialist who raised it and by the Explainability Analyst |

---

## Appendix D. Requirement origin

| Source | Requirements it produced |
|---|---|
| Claim handling practice at the pilot insurer | Chapter 2, the review sequence in 7.5, the screen content in chapter 9 |
| Regulatory framing for decision support | 2.4, BR-16, BR-46, chapter 12 in full |
| Protocol 5, explanation path | Chapter 6.14, process P6, use cases UC-18 to UC-22 |
| Audit and internal control | Chapter 13, BR-10, BR-22, BR-42, TR-01 to TR-09 |
| Model governance | Chapter 6.13, process P5, appendix A, success measures SM-03 and SM-04 |
| Ecosystem architecture and boundary | Chapter 3, process P1, scope exclusions OS-01 to OS-05 |
| Product conditions of the pilot products | Chapter 6.12, 6.15, appendix B |
| Workshops with claims adjusters | BR-08, BR-09, BR-47, BR-48, SR-07, SR-08, SR-20 |
| GNOTHEIA AGENT Fraud Evaluation Specification 0.19, approved in December 2026 | 6.17, process P8, UC-28, UC-29, SR-43 to SR-53, 12.6, 15.7, appendix E, and BR-71 to BR-85, see the mapping in appendix E |
| Fraud prevention directives of the pilot insurer | The fraud indicator rules in appendix E |

---

## Appendix E. Fraud indicator rule baseline

The baseline holds 20 fraud indicators written as 29 rules for the pilot products. The rules are maintained in the application like any other rule and may change. Every rule carries the rule set Fraud indicators, the gate Fraud Indication and the source document GNOTHEIA fraud indicator catalogue. No rule carries a product, a coverage or an insured subject, so each applies to every claim of both products, see BR-38. Three indicators apply only to some risks and are written as one rule per risk, because a rule carries at most one risk, see BR-19. Such a rule is selected only for a claim with that risk.

The indicators rest on the internal claims handling and fraud prevention directives of the pilot insurer and are grouped by what they concern: the conclusion of the policy, the documents, the person, the course of the loss and the amount. Every rule is written so that Failed means the indicator is present. The thresholds in days, percent and amounts were agreed with the approval of the fraud evaluation and can be adjusted after testing. The risk is the code from the risk catalogue.

| Indicator | Business ID | Group | Risk | Rule text |
|---|---|---|---|---|
| FR-01 | 900001 | Conclusion of the policy | Any | It is necessary that the date of loss is at least 30 days after the start of the coverage period of the policy. |
| FR-02 | 900002 | Conclusion of the policy | Any | It is necessary that the date of loss is more than 14 days before the end of the coverage period of the policy. |
| FR-03 | 900003 | Documents | Any | It is necessary that the date of loss stated in the first notice of loss, in the online form submission and in the site inspection report is the same date. |
| FR-04 | 900004 | Person | Any | It is necessary that the loss is reported no later than 7 days after the date of loss. |
| FR-05 | 900005 | Documents | Any | It is prohibited that a document filed for the claim, a photograph taken at discovery included, is dated before the date of loss. |
| FR-06 | 900006 | Documents | `theft` | It is necessary that a loss caused by theft is supported by a police confirmation stating that the loss was reported to the police no later than 1 day after the date of loss, and that the place and the items named in the confirmation match the first notice of loss. |
| FR-06 | 900021 | Documents | `burglary` | It is necessary that a loss caused by burglary is supported by a police confirmation stating that the loss was reported to the police no later than 1 day after the date of loss, and that the place and the items named in the confirmation match the first notice of loss. |
| FR-06 | 900022 | Documents | `robbery` | It is necessary that a loss caused by robbery is supported by a police confirmation stating that the loss was reported to the police no later than 1 day after the date of loss, and that the place and the items named in the confirmation match the first notice of loss. |
| FR-06 | 900023 | Documents | `vandalism` | It is necessary that a loss caused by vandalism is supported by a police confirmation stating that the loss was reported to the police no later than 1 day after the date of loss, and that the place and the items named in the confirmation match the first notice of loss. |
| FR-07 | 900007 | Documents | `fire` | It is necessary that a loss caused by fire is supported by a fire brigade report whose event date is the date of loss and whose event location is the insured location, or, where the fire brigade did not intervene, by an explanation of the claimant why it was not called. |
| FR-07 | 900024 | Documents | `explosion` | It is necessary that a loss caused by explosion is supported by a fire brigade report whose event date is the date of loss and whose event location is the insured location, or, where the fire brigade did not intervene, by an explanation of the claimant why it was not called. |
| FR-08 | 900008 | Documents | `storm` | It is necessary that a loss caused by storm is supported by a report of the national hydrometeorological institute confirming the event at the insured location on the date of loss, and that the site inspection report does not state that traces of the event are missing at the place of loss. |
| FR-08 | 900025 | Documents | `hail` | It is necessary that a loss caused by hail is supported by a report of the national hydrometeorological institute confirming the event at the insured location on the date of loss, and that the site inspection report does not state that traces of the event are missing at the place of loss. |
| FR-08 | 900026 | Documents | `atmospheric-precipitation` | It is necessary that a loss caused by atmospheric precipitation is supported by a report of the national hydrometeorological institute confirming the event at the insured location on the date of loss, and that the site inspection report does not state that traces of the event are missing at the place of loss. |
| FR-08 | 900027 | Documents | `weight-of-snow-or-ice` | It is necessary that a loss caused by weight of snow or ice is supported by a report of the national hydrometeorological institute confirming the event at the insured location on the date of loss, and that the site inspection report does not state that traces of the event are missing at the place of loss. |
| FR-08 | 900028 | Documents | `direct-lightning-strike` | It is necessary that a loss caused by a direct lightning strike is supported by a report of the national hydrometeorological institute confirming the event at the insured location on the date of loss, and that the site inspection report does not state that traces of the event are missing at the place of loss. |
| FR-08 | 900029 | Documents | `flood` | It is necessary that a loss caused by flood is supported by a report of the national hydrometeorological institute confirming the event at the insured location on the date of loss, and that the site inspection report does not state that traces of the event are missing at the place of loss. |
| FR-09 | 900009 | Documents | Any | It is necessary that the place of loss stated in the first notice of loss and in the site inspection report is the insured location of the policy. |
| FR-10 | 900010 | Course of the loss | Any | It is necessary that the site inspection report marks no damage as unrelated to the reported loss, records no discrepancy between the damage found and the course of the loss stated in the first notice of loss, and names no earlier damage, wear or poor technical condition as the cause of the damage. |
| FR-11 | 900011 | Course of the loss | Any | It is prohibited that the invoice or the damage calculation contains a damaged item that was not reported in the first notice of loss or in the online form submission, or that is not recorded in the site inspection report. |
| FR-12 | 900012 | Documents | Any | It is necessary that the photographs filed for the claim show the insured location and damage consistent with the damaged items and the cause of loss reported in the first notice of loss. |
| FR-13 | 900013 | Person | Any | It is necessary that the name, the address and the phone number of the claimant are the same in the first notice of loss, in the online form submission and in the site inspection report. |
| FR-14 | 900014 | Amount | Any | It is prohibited that the total amount claimed by the claimant exceeds the total assessed in the damage calculation by more than 50 percent. |
| FR-15 | 900015 | Amount | Any | It is prohibited that the total of the repair invoice exceeds the total assessed in the damage calculation by more than 25 percent. |
| FR-16 | 900016 | Amount | Any | It is prohibited that three or more damaged items of the claim carry the same amount claimed by the claimant. |
| FR-17 | 900017 | Amount | Any | It is prohibited that a deposit invoice exceeds 70 percent of the total assessed in the damage calculation. |
| FR-18 | 900018 | Course of the loss | Any | It is prohibited that the invoice or the deposit invoice for repair works is issued before the date of the site inspection, or that the site inspection report records the damaged item as repaired or removed before the inspection without an explanation from the claimant. |
| FR-19 | 900019 | Person | Any | It is prohibited that the claimant shares an address or a phone number with the contractor that issued the invoice or with the inspector who performed the site inspection. |
| FR-20 | 900020 | Person | Any | It is necessary that the first notice of loss and the online form submission contain no pressure by the claimant for an immediate payment and no offer to accept a lower settlement in exchange for skipping the inspection. |

**Origin of the business rules.** The fraud evaluation was specified with its own rule identifiers, which were renumbered on incorporation as follows.

| Specification | This document |
|---|---|
| BR-F01 | BR-71 |
| BR-F02 | BR-81 |
| BR-F03 | BR-82 |
| BR-F04 | BR-83 |
| BR-F05 | BR-84 |
| BR-F06 | BR-85 |
| BR-F07 | BR-73 |
| BR-F08 | BR-74 |
| BR-F09 | BR-75 |
| BR-F10 | BR-76 |
| BR-F11 | BR-77 |
| BR-F12 | BR-78 |
| BR-F13 | BR-79 |
| BR-F14 | BR-72 |
| BR-F15 | BR-80 |

---

## Appendix F. Change log

The list states, for each version, what changed and in which sections and identifiers. It complements the short version history at the beginning of the document.

| Version | Date | Changes |
|---|---|---|
| 1.0 | 15 October 2026 | Baseline for implementation |
| 2.0 | 17 November 2026 | Claim records list shows one row per claim with its current version, ordered by date of receipt, grouped by the service (UC-02, SCR-02, SR-03, SR-04, SR-06, new SR-06a, AC-01). Cumulative documents of a version made explicit (UC-12, AC-07). HITL reason position and usage count withdrawn (6.13, UC-27, SR-40, SR-41 withdrawn, AC-26, new RI-11). Saved assessment record restricted to the Claim Assessor (5.4, UC-17). Volume sections of the claim detail collapsed when it opens (SR-08). Explanation requests: claim and version columns in the list, transitions offered on the request detail only, result editable only in progress, Complete requires an attachment and Cancel a reason (SCR-08, SR-26, SCR-09, new SR-30a to SR-30c, UC-20). Reference data catalogues are independent tags carrying a code and a name only, any combination can be chosen on a rule, risk group is chosen in the categorization and has its own catalogue page, rule gate and source document are fixed lists (6.12, 6.15, BR-32 reworded, new BR-64, BR-65, UC-24, UC-26, SCR-11, new SR-36a, SR-36b, SCR-12, SR-37 reworded, new SR-39a, new AC-22a, AC-25a, RI-02). Explanation requests: cancellation reason recorded, result saved repeatedly while in progress and shown to the requester only once completed, Complete requires a saved comment and an attachment (6.14, BR-31 reworded, new BR-66, BR-67, UC-19, UC-21, UC-22, SR-30c reworded, new SR-30d) |
| 3.0 | 19 November 2026 | Saved assessment record available to every role that may open the claim detail, being the Claim Assessor and the Administrator, replacing the restriction of 20 October 2026 (5.4, UC-17). Rule lifecycle: an active rule is edited directly and each save moves the previous version to history, an active rule can be deactivated as a final state, rules are never deleted, order derived from the gate (6.12, BR-20, BR-21, BR-58 to BR-60 reworded, new BR-68, 7.8, 7.9, UC-24, UC-25, new UC-25a, SCR-11, SR-36, AC-23, AC-24, new AC-24a). Reference data items keep their code, may be renamed, carry a Disabled flag and are never deleted (6.15, BR-32, new BR-69, UC-26, SCR-12, SR-37 reworded, new SR-37a, AC-25a reworded). Version presented by its code followed by its order within the claim (6.6, new BR-70, SCR-02, SCR-08). Saved record carries the model, the model that served the call, the prompt template and the trace identifier, and no longer carries explanation requests (UC-17). Claim detail shows the number of explanation requests of the claim as a link to the request list filtered to the claim, and the list is searched by claim number (SCR-03, UC-18, UC-19, UC-20, SR-25) |
| 3.1 | 26 November 2026 | A new rule is the active version as soon as it is saved, the Work in progress and Draft history states are withdrawn (SC-11, 6.12, 7.8, BR-58 to BR-60 reworded, state table, UC-24, UC-25, SR-36, AC-22). Deactivating a rule requires a reason, which is retained with the rule (6.12 new attribute, BR-68, UC-25a with a new exception flow, SR-36, AC-24a) |
| 3.2 | 1 December 2026 | Quarantine made precise: a version is quarantined when any of its documents cannot be extracted, also during extraction (BR-37, claim version state table, traceability) |
| 4.0 | 10 December 2026 | Fraud evaluation incorporated from the Fraud Evaluation Specification 0.19, approved in December 2026, with these changes: the fraud evaluation is started and read only by the new role Fraud Specialist (`fraudspecialist`), the Administrator maintains the fraud rules without seeing fraud results and the Claim Assessor has no access to them, the Fraud Specialist may raise an explanation request on a fraud evaluation, seen only by that Fraud Specialist and the Explainability Analyst, and instead of the saved assessment record the Fraud Specialist downloads the fraud result as a JSON file (new BR-88, BR-75 reworded, SR-59, AC-46). New scope item SC-15 and stage 5, OS-08 reworded, new DP-08 and DP-09 (4.1, 4.2, 4.4, 4.5). New role, actor and stakeholder, capability matrix with a Fraud Specialist column, AP-04 extended, new AP-07 (3.4, 3.5, 5.1 to 5.5). Rule set as a mandatory attribute of every rule with its own reference data catalogue (6.2, 6.12, 6.15, new BR-71, BR-65 reworded). Evaluation type on the evaluation (6.8). New section 6.17 Fraud evaluation with BR-72 to BR-80. Fraud requests with type Fraud (6.14, new BR-86, BR-87, P6, UC-18 to UC-20, SCR-08, SCR-09, SR-27 reworded, new SR-55, SR-56). Rule selection by rule set (7.3, new BR-81). New process P8 in 7.9 with BR-82 to BR-85, state models moved to 7.10 with a fraud evaluation run model. New UC-28 and UC-29, UC-01, UC-17, UC-24, UC-25 and UC-26 extended. Fraud evaluation tab, rule set in Rules management, rule detail and reference data (SCR-02, SCR-03, SCR-04, SCR-10, SCR-11, SCR-12, SR-36a reworded, new SR-43 to SR-54). The Administrator has no access to explanation requests (5.4, UC-18, P6, SR-27, OPEN-04 decided). Filter by verdict in the rule evaluation of the assessment and of the fraud evaluation (new SR-57, SR-58, AC-47). New chapter 10 User interface describing the layout of every screen, chapters 10 to 15 renumbered to 11 to 16. Fraud wording rules in new 12.6 (WR-11 to WR-14), new labels in 12.4, new TR-10, NFR-15, new AC-21a to AC-21c, AC-26a, AC-30a, AC-30b, AC-34a and 15.7 with AC-35 to AC-45, new RI-12 to RI-15 and OPEN-09 decided. Appendices B, C and D updated, new appendix E with the 29 fraud rules and the origin of BR-71 to BR-85. Review of wording and consistency: plainer explanatory sentences, 6.10 result parts, BR-03 exception for the fraud evaluation, actors of UC-02 to UC-04 and SCR-07 to SCR-09, both notices in the JSON download (BR-75, BR-88, AC-46) |

---

*End of document.*
