# GNOTHEIA AGENT

The GNOTHEIA AGENT is the primary web application through which human users interact with the GNOTHEIA ECOSYSTEM. It presents assessments produced by the POLYCONTEXT PROCESSOR and their supporting evidence for expert inspection. Claims handlers may record voluntary HITL feedback. Final claim decisions, claim-status changes and claim closure remain in the insurer's claims system. The application uses Angular and Keycloak for authentication and role-based access control, and is maintained in English throughout: interface, reference data, feedback catalogue and generated recommendations alike. The only exception is a rule's original text, which is a verbatim quotation from the source policy document and stays in the language of that document.

The GNOTHEIA AGENT provides three functional workspaces. The **Claim Assessor** workspace serves claim inspection and HITL feedback. The **Administrator** workspace serves the maintenance of rules, reference data and the feedback catalogue. The **Explainability** workspace is where requests along the Automated Explanation path are raised, tracked and resolved. The **Fraud Specialist** works in the claim detail view, where it starts and reads a fraud evaluation of a version, described under [Fraud Evaluation](#fraud-evaluation). Access to each workspace is governed by the roles assigned in the identity provider. An application role does not by itself grant access to received provider data. [Protocol 5](https://github.com/InnovAIte-Slovakia/WP7-GNOTHEIA-Ecosystem-Documentation/blob/main/GNOTHEIA-Operational_Protocols/protocols/PROTOCOL_05_explain-request-protocol.md) defines the **Explainability Analyst** system access role and the conditions under which the Automated Explanation path may be used.

| Role | Workspace / access | Primary activity | Boundary |
|---|---|---|---|
| Claim Assessor | Claim Assessor workspace, plus own explanation requests in the Explainability workspace | Inspect evaluated POLYCONTEXT versions, documents and rule verdicts. Record voluntary HITL feedback. Trigger re-evaluation. Raise an explanation request and collect its result | Claim decision, claim-status change and closure remain in the insurer's claims system. Cannot change the status of an explanation request or alter its result |
| Administrator | Administrator workspace (Rules & Data Management) | Maintain SBVR rules, user-defined reference data and the HITL feedback-reason catalogue | System reference-data items are read-only (synchronized from integrated systems). The role alone does not assign other permissions. Maintains the fraud rules but does not see fraud results |
| Fraud Specialist | Claim Records and the claim detail view, with the Fraud evaluation tab, plus own fraud requests in the Explainability workspace | Start a fraud evaluation of the displayed POLYCONTEXT version and read its indicators. Raise an explanation request on a fraud evaluation and collect its result. Download the fraud result as a JSON file | The only role that starts or sees a fraud evaluation. Does not trigger a standard evaluation, record HITL feedback or save the assessment record, and raises explanation requests only on a fraud evaluation. The claim decision remains in the insurer's claims system |
| Explainability Analyst | Explainability workspace, all requests. System access role defined by Protocol 5 | Take up an explanation request, prepare the explanation outside the system, attach it, and resolve the request | Scope and conditions follow Protocol 5. The only role that may change a request's status or write its result |

> **A note on the screenshots.** The screens reproduced in this document come from the working prototype and show **illustrative data only**. Claim and policy identifiers, model names, timestamps, rule counts and generated recommendations are examples chosen to show the shape and layout of each view. They are not real claim data, and the particular values carry no meaning beyond the format they demonstrate. The screens of the fraud evaluation are mock-ups drawn before implementation and will be replaced by screens of the application.

---

## Claim Assessor Workspace

The Claim Assessor workspace is the primary operational interface for insurance claims handlers. Its purpose is to present the evaluated POLYCONTEXT in a structured, human-readable form that supports professional decision-making without replacing it.

A review follows the same sequence each time:

1. Open the claim from the Claim Records list, or find it directly through the global search.
2. Read the AI recommendation: the rules summary first, then what the evaluation established, what it could not resolve, and what it suggests doing next.
3. Check the provenance of the assessment in the evaluation context and, where it matters, the inference environment of that particular run.
4. Inspect the evidence, meaning the documents of the version and, rule by rule, the verdict and the reasoning behind it.
5. Compare the version on screen against the earlier versions of the claim and against the earlier evaluations of the same version, where the claim has them.
6. Record an observation where the assessment was wrong or incomplete, classified by the part of the system it concerns. Recording it also starts a new evaluation with the observation included in the input.
7. Save the assessment as a PDF record for the claim file where such a record is needed.
8. Decide the claim and record the decision in the insurer's claims system, which is outside the GNOTHEIA AGENT.

Steps 5 to 7 are optional and the order of steps 2 to 4 is left to the adjuster. Only the last step is fixed, because no step inside the application ends in an automated outcome.

### Navigation and Layout

The application is organized around a fixed header providing global navigation and a central claim detail view where all evaluation work takes place. The header provides persistent access to the following elements across all screens:

- **Global Search**: a search field allowing the adjuster to look up a claim or a POLYCONTEXT version directly by Claim ID or Policy ID, without navigating through lists.
- **Explainability**: entry point to the Explainability workspace, rendered for the Explainability Analyst, the Claim Assessor and the Fraud Specialist.
- **Application Settings**: entry point to the Rules & Data Management administrator workspace, accessible via a gear icon in the header and rendered only for the Administrator.
- **User Profile**: displays the currently logged-in user and session date.

A persistent footer displays the current system status, the identifier of the current production AI model, and links to support and documentation resources. The footer value describes the system as it stands today. The model that produced any particular assessment is stated in the Evaluation Context section of the claim detail view.

### Where a POLYCONTEXT Comes From

The application does not create claim records of its own. It is integrated with the insurer's core claim-handling system, which supplies the metadata of the claim and of the policy together with the documents filed for that claim. The documents pass through the [Knowledge Extractor](https://github.com/InnovAIte-Slovakia/WP7-GNOTHEIA-Knowledge-Extractor/blob/main/README.md), which converts files of different formats into normalized markdown extracts enriched with their metadata, and it is those extracts, rather than the original files, that the evaluation reads. The [POLYCONTEXT PROCESSOR](https://github.com/InnovAIte-Slovakia/WP7-GNOTHEIA-Polycontext-Processor/blob/main/docs/polycontext-processor.md) assembles the result into a POLYCONTEXT version together with the SBVR rules applicable to the claim, and the GNOTHEIA AGENT presents what was assembled. The pipeline itself is described in those references and is not repeated here.

Two things visible in the workspace follow from this. A new version appears when new documents are filed for the claim, because that is the moment at which the material being assessed changes. And the documents section lists the files as they were received, while the extracts prepared from them are not shown, because they are a processing artefact rather than evidence in the claim file.

### POLYCONTEXT Versions and Evaluations

Three principles govern how the workspace presents a claim over time, and they apply consistently across every view:

- **A new version is created by new documents, not by evaluation.** Triggering an evaluation assesses the existing version and does not produce a new one.
- **Versions are cumulative.** Evaluating version *n* takes into account all documents received from version 1 up to version *n*, not only those added most recently.
- **A version may be evaluated more than once.** A re-evaluation, for example after HITL feedback has been recorded, produces a further evaluation of the same version, each with its own evaluation context.

### Homescreen: Claim Records

Upon login, the Claim Assessor workspace opens directly to the Claim Records homescreen. This view presents a paginated table of all POLYCONTEXT records accessible to the authenticated adjuster, and serves as the primary entry point for claim triage and navigation.

Each row in the table represents one claim and carries its current POLYCONTEXT version, being the most recently received one. The following columns are displayed:

- Claim ID: the unique identifier of the insurance claim. It appears once, however many versions the claim has.
- Policy ID: the identifier of the policy the claim was raised against.
- Current version: the identifier of the most recent POLYCONTEXT version of the claim followed by its order within the claim, for example PCV-26-00004808 · v11. The code is the identifier and can be copied. The order shows how many versions the claim has had. Versions are presented the same way throughout the application, including the Explainability workspace.
- Creation date: the moment the current version was received by the system. This is the attribute the list is ordered by.
- Status: the processing status of the current version, *Evaluated* where an assessment exists and *Ready to Evaluate* where the version has been assembled but not yet assessed.
- Detail: a navigation action that opens the full claim detail view for the current version.

Because evaluation is voluntary, the list also contains claims whose current version has not yet been assessed. The status column distinguishes them so that an adjuster can isolate the work still outstanding. The list presents the claim rather than the version because a claim accumulates versions as documents arrive, and repeating the claim and policy identifiers once per version makes the view unreadable at production volume. The version history in the claim detail view is where the sequence of a single claim is read as a whole, and where any earlier version is opened together with its evaluations.

Ordering is by creation date, newest first, and the Claim ID, Policy ID and Creation date columns can be sorted. The date on which a version was evaluated is not an ordering attribute, because it records when an assessment was run rather than when the material arrived, so a version assessed again later would otherwise be presented as the newest one. The table is paginated with a selectable page size, twenty-five records per page by default, and carries navigation controls and a refresh action at the bottom of the view. The global search field in the application header provides a direct lookup by claim number, policy number or version code, bypassing the list entirely.

![GNOTHEIA AGENT - HOMESCREEN CLAIM RECORDS](media/gnotheiaagent-homescreen.png)

*Homescreen showing the Claim Records table. Each row is one claim and carries its current POLYCONTEXT version together with the date that version was received. The Detail action navigates to the full claim detail view, where the version history gives access to the earlier versions of the claim.*

### Key Features

The Claim Assessor workspace delivers the following core capabilities. Each of them is designed to support evidence-based decision-making while preserving full human authority over the final claim judgment.

- **AI-driven claim evaluation**: the POLYCONTEXT is automatically evaluated against a tailored set of SBVR business rules using the configured AI model. The result is presented as a structured compliance verdict with plain-language recommendations.
- **POLYCONTEXT versioning**: the system maintains a full, automatically saved version history of every POLYCONTEXT, allowing the adjuster to trace how the claim context evolved as new documents were added. A version records the set of documents available at that point. The claim and policy attributes are held once for the claim and are refreshed when the source system sends updated data, so each evaluation additionally retains the complete input it was given, which is what an older assessment is reconstructed from.
- **Document management**: all documents attached to the POLYCONTEXT are listed with their file name, content type and filing metadata, with direct access to full document content. Documents enriched during intake also carry the attributes extracted from them, such as the capture time and geolocation of a photograph.
- **Rules engine transparency**: each evaluated SBVR rule is presented with its formal requirement, verdict and reasoning entries, making the basis of every AI compliance assessment traceable.
- **Evaluation context and traceability**: every assessment carries the identifiers of the model, rule set and prompt template that produced it, together with a trace identifier linking the record to the underlying system log. These are recorded with the evaluation itself rather than read from current configuration, so an older assessment continues to show the environment that actually produced it. A help control beside the model identifier opens the **model inference environment** of that run, with its runtime inference parameters and deployment specifications.
- **Evaluation trigger**: the adjuster can manually initiate a new AI evaluation of the current POLYCONTEXT at any point, for example after new documents have been added.
- **Human-in-the-Loop (HITL) feedback**: the adjuster can record professional observations, confirmations or disagreements with the recommendation directly on the POLYCONTEXT, classified against a maintained catalogue of feedback reasons. Each observation is stored with the evaluation it was submitted for, so it is always clear which assessment it responds to and which run it was given to.
- **Saving the assessment**: the displayed POLYCONTEXT version and evaluation can be downloaded as a PDF record for the claim file, described below under Saving the Assessment.

### Claim Detail View

The structure follows the order in which a claims adjuster actually works: first the overall picture, then the situation the claim describes, then the evidence rule by rule. The adjuster never has to accept an intermediate AI conclusion without seeing what it rests on.

The claim detail view is the central working surface of the Claim Assessor workspace. It is structured into the following sections:

**Claim Header.** The top of the detail view identifies the claim by its Claim ID and associated POLYCONTEXT ID, together with the trace identifier of the displayed evaluation, which can be copied for support and audit purposes. From here the adjuster can initiate the primary actions available for the claim: requesting an Automated Explanation where the role permits it, saving the assessment as a PDF record, and triggering a new AI evaluation of the current POLYCONTEXT. The header also shows the number of explanation requests raised for the claim, linking to the request list filtered to that claim.

**Evaluation Context.** This section states the provenance of the assessment the adjuster is looking at. It opens with the POLYCONTEXT version and the evaluation within it, shown prominently as, for example, Version V3 and Evaluation E2. A POLYCONTEXT may have several versions and each version several evaluations, so it must be immediately clear which record is on screen. The remaining fields give the date as of which the assembled data is valid, the timestamp of the evaluation run, the trace identifier, and the identifiers of the AI model, rule set and prompt template that produced it. All values are bound to the displayed version and evaluation and change together with them, so that an assessment made weeks earlier is never described in terms of the system's present configuration.

**Model Inference Environment.** The model identifier in the evaluation context carries a help control beside it. Opening it shows, in a modal window over the detail view, the inference environment of that particular run: the runtime inference parameters and the deployment specifications the assessment was produced under. The view is read-only and informational. It is there so that an assessment can be read together with the conditions that produced it, and so that a difference between two evaluations of the same version can be traced to a change in those conditions rather than to the evidence. Because the environment is recorded with each evaluation, an older assessment continues to show the environment it actually ran under, not the system's present configuration.

The modal is presented at two levels. The first states, in six lines, what the environment means for the assessment on screen: which **model** answered, how it is **deployed**, whether the run is **repeatable**, whether the **input** fitted into the model's context window, whether the **output** was cut off by the token limit, and how the **run** itself ended. Each line is a plain-language statement with the figures that support it beneath it, so that an adjuster who is not an engineer can tell whether the assessment was produced under sound conditions without reading a parameter table.

*Screenshot not included in the public release.*

*Model inference environment, first level of the modal, stating what the environment means for the displayed evaluation: the model, its deployment, the repeatability of the run, the input and output token limits, and the outcome of the run.*

The second level is opened with **Show more (audit detail)** and sets out the recorded values themselves, grouped as model identity, deployment, runtime configuration of the inference server, the request parameters sent by the application, the limits and capabilities of the model, and the token and timing record of the run. Where a recorded value and the conditions of the run do not sit together, the group carries a short advisory note saying so. Typical cases are a requested token limit above what the model can return, a request parameter departing from the backend default, and a capability the model offers but the pipeline does not use. An assessment may later have to be read against such a difference. This level is addressed to audit and support rather than to claim handling, and it is where the deployment address of the model is shown. That address appears nowhere else in the application and is not carried into the saved assessment.

*Screenshot not included in the public release.*

*Audit detail of the model inference environment: model identity, deployment, runtime configuration, the request parameters sent by the application, the model's limits and capabilities, and the token and timing record of the run, with advisory notes where a recorded value and the conditions of the run do not agree.*

**AI Recommendation.** A dedicated card presents the result of the automated evaluation in plain language. It opens with the permanent notice that this is a recommendation and not a decision, followed by a rules summary giving the total number of rules evaluated alongside their passed, failed and unresolvable counts. The card carries no single summarising verdict and no status badge: the conclusion is drawn by the claims handler from the material presented, not stated for them by the interface. Three sections follow. **Summary** sets out what the evaluation established, by area of the assessment. **Missing information** names what the evaluation could not resolve and what would be needed to resolve it. **Recommendations** lists the specific actions the adjuster may consider in handling the claim. The claim, the policy and the documents are given to the model as facts it must not change, correct or add to, and it returns them alongside its findings. Where the returned copy differs from what was sent, the difference is recorded with the evaluation and the card indicates that the assessment was produced with reservations, because a model that altered its input may also have reasoned from the altered version.

**Claim Details.** This section presents the core structured data of the claim as received from the source insurance system: claim identifier, claimant name, date of loss, date reported, loss event type, a short loss summary, and a description of the reported damage.

**Policy Details.** Adjacent to the claim data, this section shows the policy context applicable at the time of loss: policy identifier, product code and name, policy status at the date of loss, and the coverage validity period.

**POLYCONTEXT Version Documents.** This section lists the documents of the claim as they stood at the displayed version, cumulatively from the first version up to and including it, which is the set the evaluation was given: photographs, invoices, claim report forms, settlement notices, insurance policy documents and other supporting files. Like the feedback and the two histories, it is collapsed by default and shows the number of documents while collapsed. For each document the adjuster can see its file name, content type, filing timestamp and, where available, the attributes extracted from it, and can open the full document content. Selecting a document opens its content in a modal window over the detail view, and the adjuster closes it to return to the assessment. Only the documents as filed are listed. The derived extracts the system prepares for evaluation are not shown.

**Rules Evaluation.** This section presents the detailed output of the SBVR rule compliance assessment. For each rule evaluated, the adjuster can see the rule identifier, its formal requirement text, the resulting verdict (passed, failed or unresolvable), and the model's reasoning entries setting out the supporting or contradicting evidence considered. The section is collapsed when the detail opens and shows how many rules passed. Once it is opened, the filter chips All, Failed, Passed and Unresolvable, each with its count, narrow the list to the rules with one verdict.

The three verdicts are defined once for the whole GNOTHEIA ECOSYSTEM and the same definition is used by every component that produces, evaluates or trains on a rule outcome, so that a verdict means the same thing in the application, in the generated datasets and in the evaluation reports. **Passed** means that the evidence in the context demonstrates that the rule's condition is satisfied. **Failed** means that the evidence demonstrates that it is violated. **Unresolvable** means that the model could not reach either conclusion without assuming something the file does not state, and it is set in four situations: the context holds no evidence relevant to the subjects or conditions of the rule, the information present is ambiguous or incomplete, more information than was provided would be needed to decide with confidence, or the rule is satisfied only vacuously because the subject it applies to does not occur in the claim at all.

Unresolvable is therefore a statement about the file rather than about the claim, and in a real evaluation it is the most frequent outcome. It is not a weaker form of failure and it does not indicate a faulty rule. It marks the place where a human has to look, and it is the material from which the Missing information section of the AI Recommendation is built. Reading it as a negative verdict would invert the meaning of the assessment.

**HITL Feedback.** Claims handlers may voluntarily record observations on the AI assessment. Each entry combines a written observation with a classification selected from the feedback-reason catalogue, and is stored together with the POLYCONTEXT version and evaluation it responds to and the wording of the recommendation it concerns. Existing feedback is presented with reviewer, classification, version and evaluation and timestamp information, and can be filtered by reason. Any handler may copy an existing observation into a new one, which is how a point is carried into a later evaluation. Recording feedback is separate from a final claim decision or claim closure. Protocol 5 defines the required logging and re-evaluation when feedback is recorded, and its complete implementation must be supported by system evidence. Any later reuse for model tuning remains subject to the applicable governed training process.

**Evaluation History of POLYCONTEXT Version.** Each version may be evaluated more than once, after feedback has been recorded or once the rule base or model configuration has moved on. This section lists the evaluations of the version currently displayed, each with its own execution identifier and its position within the version, when it ran and who started it. It is collapsed by default and expanded when the adjuster wants to compare runs. Selecting an entry loads that evaluation. Switching to another version in the version history replaces the contents of this section with that version's evaluations.

**POLYCONTEXT Version History.** The system maintains a full version history of the POLYCONTEXT. Each version is timestamped, carries the name under which it was filed, states the channel it came through, and is annotated with the number of documents it includes, counted cumulatively up to that version, and the number of times it has been evaluated. Each version also carries a processing status indicating whether it has been evaluated. A control allows the adjuster to load older versions. The system automatically saves each POLYCONTEXT version.

![GNOTHEIA AGENT POLYCONTEXT - CLAIM DETAIL VIEW](media/gnotheiaagent-polycontext.png)

*Claim detail view showing the adjuster workspace with AI recommendation, claim and policy context, POLYCONTEXT documents, SBVR rule evaluation results, and the HITL feedback section.*

![GNOTHEIA AGENT POLYCONTEXT - DOCUMENT VIEW](media/gnotheiaagent-document-panel.png)

*Document view opened from the POLYCONTEXT Version Documents section, showing the document identifier, type and filing dates together with its extracted content.*

### Recording HITL Feedback

Feedback is voluntary, but where it is given it is classified. Alongside the written observation the handler selects between one and three reasons from a catalogue maintained by the Administrator, grouped by the part of the system the observation concerns:

- **Documents**: a required document was missed or wrongly flagged, a document was classified as the wrong type, or a value was read from it incorrectly.
- **Rules**: a rule was applied that does not belong to the claim context, a rule was evaluated against the evidence incorrectly, a rule was marked unresolvable although the file contains what is needed to decide it, or an applicable rule is absent from the evaluation.
- **Data and context**: system metadata contradicts the documents, the wrong policy context was used, or a decisive fact lies outside the data available to the system.
- **Output**: the conclusion does not follow from the findings, the reasoning cites a source that does not support it, or the recommendation is unclear or unusable.
- **Other**: none of the above applies, and a written description is required.

The classification exists because a free-text observation alone does not indicate where the system underperformed. Grouping the reasons in this way allows feedback to be routed to the part of the pipeline it concerns, whether that is document extraction, the rule repository, source-system integration or model output, and makes the volume of feedback measurable over time. The stored value is the reason code rather than its label, so that statistics remain stable if wording is later revised.

Reasons are never pre-selected and the catalogue is not filtered by the content of the claim, since feedback is most valuable where the system failed to notice something. Recording feedback also starts an evaluation of the POLYCONTEXT with the observation included in the input, and the action is labelled accordingly so that the consequence is evident before it is taken.

**Only one observation reaches the model at a time: the most recent one recorded on the version being evaluated, or none at all.** The first evaluation of a version therefore runs without feedback, since feedback is a response to a result. Every later evaluation of that version runs with the latest observation. Observations do not carry over to a new version. When documents arrive and a new version is created, its first evaluation again runs without feedback, and a point worth keeping is carried forward by copying an earlier observation into a new one. This keeps the model's instruction single and current rather than an accumulating list of remarks, some of which have already been addressed. All observations remain stored with the evaluations they were submitted for and are visible in the claim detail view. The restriction concerns only what is submitted to the model.

![GNOTHEIA AGENT POLYCONTEXT - HITL FEEDBACK REASON SELECTION](media/gnotheiaagent-hitl-reason-picker.png)

*Reason selection presenting the feedback catalogue grouped by the part of the system an observation concerns, with each entry shown by its label and code and the permitted number of selections stated throughout.*

### Saving the Assessment

The assessment on screen can be downloaded as a PDF record of the POLYCONTEXT version and the evaluation being displayed. The file is produced by the server rather than by the browser, because part of what it contains, in particular the record of which rules were applied to the claim and why, is held internally and is never sent to the client.

The record carries nine sections in a fixed order: the evaluation context, including the model, the model that served the call, the prompt template and the trace identifier, the AI recommendation, the claim details, the policy details, the documents of the version, the rule evaluation with the reasoning behind each verdict, the HITL feedback recorded against the evaluation, the evaluation history of the version, and the version history of the POLYCONTEXT. Explanation requests and fraud evaluations are not part of the record. It opens with the permanent notice that the content is a recommendation and not a decision, and it states who generated the record and when.

The file name identifies what the record is and which run it describes, in the form `polycontext_<claimId>_<version>_E<n>_<yyyyMMdd-HHmm>.pdf`. The purpose of the record is to fix what the system knew and concluded at one moment, so that the claim file holds the assessment in the form in which the adjuster saw it. How the record is then used or shared is left to the assessor.

Saving the assessment is available to the Claim Assessor and the Administrator, and the service enforces this, so another role cannot obtain the record by calling the service directly. The Fraud Specialist does not save the record and downloads the fraud result as a JSON file instead, see [Downloading the Fraud Evaluation](#downloading-the-fraud-evaluation).

### Recommendation, Not Decision

The GNOTHEIA AGENT does not decide claims. It presents an assessment and a recommendation, and the decision is taken by the claims handler and recorded in the insurer's claims system. This boundary is reflected in the wording of every output the application produces:

- A result is never stated as an accomplished fact. Wordings such as "claim approved", "claim rejected" or "payment authorised" are not used.
- Where an output carries a summarising statement, as the explainability export does, it begins with *Recommended* and names what is being recommended. The AI Recommendation card carries no such statement.
- Passive constructions implying that the system acted are avoided.
- Individual entries in the recommendations list are instructions addressed to the handler and may remain in the imperative.

A permanent notice accompanies the recommendation, stating that it is a recommendation and not a decision and that the claim is decided by the claims handler and recorded in the claims system. The notice is always visible, cannot be edited or dismissed, and accompanies the recommendation in every output that leaves the application.

---

## Fraud Evaluation

The fraud evaluation is a second, separate evaluation of a POLYCONTEXT version, this time against a set of fraud indicator rules instead of the rules of claim handling. It points to circumstances that deserve a closer look, for example a loss reported long after it happened, an invoice much higher than the damage assessed, or repairs invoiced before the inspection took place. A fraud indicator is not a finding of fraud. The fraud evaluation carries no score, no traffic light and no verdict on the claimant, and it does not reject, block or mark a claim.

The fraud evaluation is available only to the **Fraud Specialist**, a role assigned in Keycloak (`fraudspecialist`). The Fraud Specialist starts it and is the only role that sees its result. The Administrator maintains the fraud rules in Rules Management but does not see fraud results, and for the Claim Assessor and the Explainability Analyst the claim detail view looks as if no fraud evaluation existed. The result is need to know. It does not appear in the Claim Records list, in search, in the claim header or in the saved assessment, and it leaves the application only as the subject of an explanation or as the download of the Fraud Specialist, both described below.

### Starting a Fraud Evaluation

The Fraud Specialist opens a claim from Claim Records or through the global search, chooses the version to be checked and selects **Fraud evaluation** in the claim header. The action is available when the version is *Ready to Evaluate* or *Evaluated* and has no fraud evaluation, or when its last fraud evaluation failed. While a run is in progress, and once the version has a completed fraud evaluation, the action is inactive and its tooltip says why. Where no fraud rule applies to the claim, the application says so and nothing runs.

A fraud evaluation does not change the status of the version and does not block a standard evaluation, so both can run on the same version at the same time. A version has at most one completed fraud evaluation, and a new fraud evaluation comes with a new version, when new documents arrive. The fraud evaluation of an earlier version is opened by choosing that version in the POLYCONTEXT Version History.

The POLYCONTEXT PROCESSOR selects the active fraud rules that match the claim, by the same matching as every other rule, and gives the model the claim, the policy, the documents of the version and those rules, with a prompt template written for the fraud evaluation. The model receives neither the result of the standard evaluation nor any HITL observation, because a model that is shown a positive assessment first tends to find no indicators.

### The Fraud Evaluation Tab

Once a fraud evaluation of the displayed version has been started, the claim detail view of the Fraud Specialist carries two tabs, **Assessment** and **Fraud evaluation**. The detail opens on the Assessment tab and the fraud tab is opened on purpose. The tab row names the displayed version, for example Polycontext version 3 of 3 · PCV-26-00007309.

The tabs switch only the sections that belong to an evaluation:

- **Fraud Evaluation Context**: the version and the fraud evaluation, a line stating which version was evaluated and with how many documents, the date as of which the data is valid, the time of the run, who started it, the model, the prompt template, the rule set with the number of rules, and the trace identifier. The help control beside the model opens the same model inference environment as in the Assessment tab, filled with the values of the fraud run. **Download** beside the status saves the fraud evaluation as a JSON file.
- **Fraud Indicators**: the fixed notice, the counts of the rules with their meaning for the fraud context, and the three sections Summary, Missing information and Recommendations.
- **Fraud Rules Evaluation**: collapsed when the tab opens, like the rules evaluation of the assessment, with a badge showing how many rules failed. Opened, it offers the filter chips All, Failed, Passed and Unresolvable with their counts and lists every fraud rule with its requirement, verdict and reasoning, by business identifier.

HITL feedback and the evaluation history are not shown in the fraud tab. The claim details, the policy details, the documents of the version and the version history are shared by both tabs, because every indicator has to be checked against them. When the tabs are shown, the sections that belong to an evaluation are grouped directly under them, so in the Assessment tab the rules evaluation, the HITL feedback and the evaluation history come before the claim and policy details.

![GNOTHEIA AGENT POLYCONTEXT - FRAUD EVALUATION TAB](media/gnotheiaagent-fraud-tab.png)

*Claim detail view of the Fraud Specialist with the Fraud evaluation tab: the tab row with the displayed version, the fraud evaluation context with Download, the fraud indicators with the fixed notice and the counts, the fraud rules filterable by verdict and the shared sections below. Mock-up drawn before implementation.*

The verdicts keep the names and definitions they have everywhere in the GNOTHEIA ECOSYSTEM, and every fraud rule is written so that **Failed means the indicator is present**. The counts carry a short explanation for the fraud context: Passed means the indicator is not present, Failed means it is present, and Unresolvable means the file does not yet allow it to be checked. Unresolvable will be frequent early in a claim, so the useful message is often that an indicator can be checked once a particular document arrives, which is what Missing information names.

A fixed notice stands above the result and cannot be edited or dismissed: *Fraud indicators point to circumstances that deserve a closer look. They are not a finding of fraud and must not be the only basis of any decision about the claim. Failed means the indicator is present in the file. Unresolvable means the file does not yet allow it to be checked.* The reasoning is written in neutral, factual language that does not accuse the claimant. The recommendations are verification steps, for example asking the contractor about an item on the invoice that the claimant never reported, and never conclusions such as rejecting the claim.

### Downloading the Fraud Evaluation

The fraud evaluation is not part of the saved assessment, and the Fraud Specialist does not have Save as. Instead, **Download** in the fraud evaluation context saves a completed fraud evaluation, with or without warnings, as a JSON file. The file holds the fraud evaluation in the structure in which the system stores it: the identification of the run and of the version, the evaluation type, the status, who started the run and when, its duration, the model and its inference environment, the prompt template, the rule set, the applied rules, the validation differences, the summary with the counts, the missing information and the recommendations, and every fraud rule with its verdict and reasoning. It does not contain the claim, the policy and the documents that were submitted to the model, nor the prompt, the credentials or the deployment address of the model. It carries the fixed fraud notice and the notice that the content is a recommendation and not a decision.

The file name states what the file holds and which run it describes, in the form `fraud_<claimId>_<version>_FE<execution>_<yyyyMMdd-HHmm>.json`, for example `fraud_260000021_PCV-26-00007309_FE7711_20261210-0930.json`, where the time is the moment of the download. Download is available only to the Fraud Specialist, and the service refuses it to every other role.

### States of a Fraud Evaluation

The fraud tab has three states. **Running** shows the version, when the run started and who started it, and the Fraud Specialist may leave the claim and come back for the result. **Failed** shows the time, what is known about the cause and the trace identifier, and offers to run the fraud evaluation again. **Completed** shows the result.

The input of a fraud evaluation is stored as it was sent to the model and the response never changes it. The claim, the policy and the documents shown in the tab come from the version, and the counts are computed from the rule verdicts rather than taken from the model. A completed run is marked either *Completed* or *Completed with warnings*. Completed with warnings means that the response was not entirely in order: the model changed its copy of the claim, the policy or the documents, changed the text of a rule, returned a rule it was not given, left a rule out, or left a verdict or its reasoning empty. The status is shown in the fraud evaluation context and the result is read with reservations.

![GNOTHEIA AGENT POLYCONTEXT - STATES OF THE FRAUD EVALUATION](media/gnotheiaagent-fraud-states.png)

*The three states of the Fraud evaluation tab and the behaviour of the Fraud evaluation action in the claim header. Mock-up drawn before implementation.*

### Explaining a Fraud Verdict

Where the reasoning of a fraud verdict is not enough, the Fraud Specialist asks for an explanation in the same way as the Claim Assessor does for an assessment. **Explain** is offered in the claim header while the Fraud evaluation tab is displayed, and the request is bound to the fraud evaluation on screen. Such a request is a **fraud request**. It carries the type *Fraud* in the request list and in the request detail, and it is seen only by the Fraud Specialist who raised it and by the Explainability Analyst. The Claim Assessor does not see it, and it is not counted in the number of requests the Claim Assessor sees in the claim header. Otherwise a fraud request follows the same path as any other request: the analyst takes it up, prepares the explanation outside the system, attaches it and completes the request, and the Fraud Specialist collects the result. The link back to the claim from a fraud request opens the Fraud evaluation tab with the fraud evaluation the request concerns, and the attached explanation carries the fixed fraud notice alongside the recommendation notice.

HITL feedback is not recorded on a fraud evaluation. Human oversight is kept nonetheless, because the fraud evaluation runs only on request, decides nothing and carries no score, and the decision about the claim stays with people, outside the application.

### The Fraud Rules

The initial set holds 20 fraud indicators written as 29 rules, derived from the internal claims handling and fraud prevention directives of the pilot insurer. They are grouped as follows:

- **Conclusion of the policy**: a loss very soon after the start of cover or shortly before its end.
- **Documents**: dates or places that do not match across the documents, a document dated before the loss, a missing police, fire brigade or weather report where the risk requires one, photographs that do not show what was reported.
- **Person**: a loss reported late, claimant details that differ between documents, an address or phone number shared with the contractor or the inspector, pressure for an immediate payment.
- **Course of the loss**: damage the inspector marks as unrelated, items invoiced that were never reported or inspected, repairs invoiced before the inspection.
- **Amount**: claimed or invoiced totals well above the damage calculation, identical amounts on several items, a high deposit invoice.

Every fraud rule carries the rule set Fraud indicators and the gate Fraud Indication. None is scoped to a product, coverage or insured subject, so each applies to every claim. Three indicators apply only to some risks, being the police confirmation, the fire brigade report and the report of the national hydrometeorological institute, and are written as one rule per risk, so that each is selected only for a claim with that risk. No indicator may rest on a protected characteristic or a proxy for one, such as name, nationality, language, address area or contact channel.

---

## Administrator Workspace

The Administrator workspace is the configuration and maintenance interface of the GNOTHEIA AGENT. It is accessible via the gear icon in the application header and is intended for users responsible for maintaining the rule base, the reference data and the feedback catalogue that drive the AI evaluation pipeline. The workspace is organized under the **Rules & Data Management** screen, divided into three tabs: **Rules Management**, **Reference Data** and **HITL Reasons**.

![GNOTHEIA AGENT POLYCONTEXT - RULES MANAGEMENT](media/gnotheiaagent-rules-management.png)

*Rules management view showing the administrator workspace for maintaining SBVR rules and reference data.*

### Rules Management

The Rules Management tab provides a centralized catalog of all SBVR business rules configured in the system. Rules are displayed in a searchable and filterable table. Each rule entry shows its identifier, a preview of the rule text, the product code the rule is scoped to, its rule set, and the date from which it is valid. A **Rule Set** filter narrows the list to the rules of claim assessment or to the fraud indicators. It is empty by default, so the list shows both sets. The **Edit** action on each row opens the rule detail, where the actions available for the version are offered:

- **Edit**: changes an active rule. The save creates a new active version and the previous one moves to History.
- **Deactivate**: withdraws an active rule from use. The administrator states the reason, which stays with the rule. Deactivation is final.

Rules are never deleted.

![GNOTHEIA AGENT POLYCONTEXT - RULES CATALOG WITH RULE SET](media/gnotheiaagent-fraud-rules-catalog.png)

*Rules catalog filtered to the rule set Fraud indicators, with the Rule set column. Mock-up drawn before implementation.*

New rules are created via the **Create Rule** action, which opens the same detail form in creation mode. A new rule is active as soon as it is saved.

![GNOTHEIA AGENT POLYCONTEXT - CREATE RULE](media/gnotheiaagent-create-rule.png)

*Create rule form showing the two groups of the rule detail: the categorization that scopes the rule to a claim context, and the source and context fields carrying the rule text, its validity and its place in the source document.*

The rule detail form is structured into two groups. **Categorization** holds the fields that scope the rule to a claim context:

- **Rule Set**: the set the rule belongs to, Claim assessment or Fraud indicators (mandatory, Claim assessment by default). It decides which kind of evaluation selects the rule. The standard evaluation uses only rules of Claim assessment and the fraud evaluation only rules of Fraud indicators. Changing it is an edit and creates a new version.
- **Product Code**: the insurance product scoping the rule, for example PBI, PHI, HHI or RBI.
- **Coverage Type**: the coverage type within that product.
- **Insured Subject**: the insured subject the rule concerns, for example house, flat or household contents.
- **Risk Group**: the group the rule belongs to, for example fire or water. It organises rules for the administrator and is not used in rule selection.
- **Risk**: the risk the rule addresses, for example windstorm or water damage.

Product code, coverage type, insured subject, risk group and risk are independent. Each offers the whole catalogue, none is mandatory, and any combination may be chosen, so that any product structure can be expressed on the rule.

![GNOTHEIA AGENT POLYCONTEXT - CREATE RULE WITH RULE SET](media/gnotheiaagent-fraud-create-rule.png)

*Create rule form of a fraud rule, with Rule set as the first field of the categorization and the gate Fraud Indication. Mock-up drawn before implementation.*

**Source & Context** holds the rule itself and its provenance:

- **Rule Text**: the full formal SBVR rule statement (mandatory).
- **Valid From / Valid To**: the business validity window defining when the rule version is in force. Where they are not stated, the version is treated as valid from 1 January 2000 and without an effective end.
- **Source Document**: the document from which the rule was extracted (mandatory).
- **Business Id**: the business identifier of the rule, stable across all versions of the same rule (mandatory).
- **Gate**: the point in claim handling at which the rule is evaluated, being First Notification of Loss, Claim Registration, Claim Assessment or, for a fraud rule, Fraud Indication (mandatory). The order in which rules are evaluated is derived from the gate by the application and is not entered.
- **Status**: the workflow state of the version on display.

Product, coverage, insured subject and risk are the tagging mechanism that connects each rule to the correct evaluation context. At evaluation time, the POLYCONTEXT PROCESSOR compares these tags against the metadata of the incoming POLYCONTEXT and includes only rules whose tags match the claim context. None of them is mandatory and each carries at most one value. A rule left untagged is treated as a general rule and is applied in every evaluation of its rule set.

Rules are versioned, and it is the version that carries the workflow. A new rule becomes the **Active** version as soon as it is saved, there is no draft state. An active rule is edited directly: every save creates a new active version and moves the previous one to **History**, so that an assessment made in the past can still be read against the rules that were in force when it ran. A rule that no longer applies is deactivated, with a stated reason. **Deactivated** is a final state: the rule is no longer selected for evaluations, remains readable, and its business identifier may later be used by a new rule. The set of rules selected for a given evaluation is recorded with that evaluation and is identified in the Evaluation Context section of the claim detail view.

![GNOTHEIA AGENT POLYCONTEXT - EDIT RULE](media/gnotheiaagent-edit-rule.png)

*Rule detail of a rule version, showing the categorization and the source and context fields, with the Workflow and Edit actions available for the version.*

### Reference Data

The Reference Data tab maintains the controlled vocabularies used for rule scoping and matching during Polycontext evaluation. Keeping these catalogs accurate is a prerequisite for correct rule selection, because a misconfigured catalog value causes rules to be either omitted from or incorrectly included in evaluations.

The following six catalogs are maintained:

- **Product Code**: identifies the insurance product type to which a rule applies, for example RBI, HHI or SME.
- **Coverage**: defines the coverage type, for example BUILDING, HOUSEHOLD, LIABILITY or ASSISTANCE.
- **Insured Subject**: specifies the insured entity or object, for example REAL\_ESTATE, BUILDING, HOUSEHOLD\_CONTENTS or INVENTORY.
- **Risk Group**: groups by which rules are organised, for example FIRE, WATER, THEFT or NATURAL.
- **Risk**: classifies the risk category a rule addresses, for example WINDSTORM, WATER\_DAMAGE\_GENERAL or EXTERNAL\_VANDALISM.
- **Rule Set**: the sets a rule may belong to, being Claim assessment and Fraud indicators. It is not a scoping catalog and is not matched against the claim.

The catalogs are independent tags. Each item carries a code, a name and a Disabled flag, and is not linked to items of another catalog. How products, coverages, insured subjects and risks fit together is expressed on each rule by the combination chosen in its categorization. The Gate and the Source Document offered on a rule are fixed lists and are not maintained in Reference Data.

Each catalog item carries a type designation. **System** items are imported from or synchronized with integrated systems such as policy administration and product configuration, and are read-only: they cannot be edited or deleted. **User-defined** items are created directly within the GNOTHEIA AGENT via the **Add New Item** action. Their code is fixed once created, their name can be corrected, and they can be disabled and enabled again. Items are never deleted. A disabled item is not offered when a rule is created or edited, while rules that already carry it keep it and are selected as before. Both catalog categories and individual items within a selected catalog are searchable.

![GNOTHEIA AGENT POLYCONTEXT - REFERENCE DATA](media/gnotheiaagent-reference-data.png)

*Reference data view showing the controlled vocabularies for product codes, coverage types, insured subjects, and risk categories.*

### HITL Reasons

The HITL Reasons tab maintains the catalogue of feedback reasons offered to claims handlers when they record an observation. Maintaining the catalogue in the application rather than in configuration allows the classification to evolve with the system as new failure modes become apparent, without a release.

Each entry carries its code, its group, the label and help text shown to the handler, and its status. The code is fixed once the entry is created, because recorded feedback refers to it. The catalogue is ordered by group, and neither an explicit position within a group nor a count of the observations referring to a reason is maintained, decided on 28 October 2026.

The following principles apply to the catalogue:

- **A reason is never deleted, only deactivated.** Historical feedback refers to it and the audit record is not rewritten retrospectively. Deactivation is reversible, and because the stored value is the code rather than the wording, feedback recorded against a deactivated reason remains attributable.
- **Every change is logged**: who made it, when, which field, and the value before and after.
- **Access is restricted to the Administrator role.**

![GNOTHEIA AGENT POLYCONTEXT - HITL FEEDBACK REASONS](media/gnotheiaagent-hitl-feedback-reasons.png)

*HITL Reasons tab showing the administrator view of the feedback catalogue with each reason's code, group, label and status.*

---

## Explainability Workspace

The Explainability workspace supports the Automated Explanation path defined by Protocol 5. It is where a request for an explanation of how the model arrived at a recommendation is raised, followed and resolved.

The application records and tracks explanation requests, but it does not itself produce explanations. The explanation is prepared by the Explainability Analyst outside the system, using the trace identifier and the run details carried by the request, and is then attached to that request as one or more documents. What the application guarantees is that the request is registered, carries a stated question, is attributable, and is permanently bound to the evaluation it concerns. Neither the entry point in the header nor the request action in the claim detail view is rendered for roles without access.

**Raising a request.** From the claim header, the Claim Assessor can raise a request for the evaluation currently displayed, and the Fraud Specialist can raise one for a fraud evaluation, see [Explaining a Fraud Verdict](#explaining-a-fraud-verdict). The action opens a dialogue in which the requester states what they need explained. A request is not created without it, because an explanation that does not answer a stated question is of little use to anyone. The claim header then shows how many explanation requests the claim has, across all its versions and evaluations, as a link to the request list filtered to that claim. A claim with no request shows no link.

The request is bound to that specific evaluation rather than to the POLYCONTEXT version. A version may have been evaluated more than once, before and after feedback was recorded or under different model configurations, and each run calls for its own explanation. The application confirms that the request has been created and offers a direct link to it.

**Following requests.** The workspace lists explanation requests with their identifier, the claim, the polycontext version and evaluation it concerns, the type, where a request on a fraud evaluation is marked *Fraud*, the time they were raised, the requester, the status and the time the request was resolved. The list shows the current status of each request. Status is changed on the request detail, through the named transitions available at each step, being start, complete and cancel, rather than by selecting a state, so only a valid next step can be taken. Requests can be searched by claim number and filtered by status and by date range, and the Explainability Analyst can also filter them by type. A request is raised, taken up, and then either completed or, where an explanation will not be produced, cancelled with a stated reason. Status is changed by the Explainability Analyst, and the application does not advance it on its own.

**Working a request.** The request detail presents, read-only, everything needed to begin: the polycontext and claim, the evaluation, the trace identifier, and the model, rule set, prompt template and inference environment of that run, together with the requester and the request they stated. The analyst records a comment on the result and attaches the explanation as one or more documents, then closes the request. A request cannot be completed without an attached result, and once it is closed the comment and the attachments become immutable. Attached documents are served in isolation from the application session. Every status change is retained with its author and time.

**Who sees what.** The workspace is open to the Explainability Analyst, the Claim Assessor and the Fraud Specialist. The Administrator has no access to explanation requests. The analyst sees every request and is the only role that may change a status, write the result comment, or add and remove documents. The Claim Assessor sees only the requests they raised themselves, in full, and may download their attachments. The Fraud Specialist likewise sees only the fraud requests they raised. Fraud requests are never shown to the Claim Assessor. The restriction is enforced by the service, not by the interface.

**The result.** In line with Protocol 5 the explanation is expected to set out the input submitted to the model, the business rules applied before and after inference, the model output, the contribution of individual inputs to individual output tokens, a consistency check of the computation, and the trace identifier linking the explanation back to the original prediction. Because the document leaves the application, it carries the recommendation notice as every other output does.

![GNOTHEIA AGENT POLYCONTEXT - EXPLAINABILITY WORKSPACE](media/gnotheiaagent-explainability-workspace.png)

*Explainability workspace listing explanation requests with their identifier, the claim and the polycontext version they concern, the time each was raised and its current status. Completed requests give access to the attached explanation.*

### Explanation Request Detail

Each entry in the workspace opens its own detail view, the working surface on which a request is answered. It is reached from the request list, including the list opened from the claim header filtered to one claim, and from the confirmation shown when a request is raised.

**Request details.** The view opens with the identity of the request: its explainability identifier, the claim number and the POLYCONTEXT version code it concerns, the time it was raised, and its current status. Beside the status are the transitions available at that step: Start explanation and Cancel while the request is initial, Complete and Cancel while it is in progress, and none once it is completed or cancelled. Cancelling requires a stated reason, which is then fixed and shown to the requester. The POLYCONTEXT identifier links back to the claim detail view, so the analyst can see the assessment the question was asked about without leaving a trail of browser tabs.

**Requester.** The question as the requester wrote it, with their name and the time they submitted it. It is presented as written and cannot be edited by anyone, including the analyst, because it is the statement of what was asked and an answer is judged against it. The text can be copied, which is how an analyst carries the question into whatever tool the explanation is prepared in.

**Explanation results.** This is where the answer is recorded. The analyst writes a comment setting out what the explanation established, and attaches the explanation itself as one or more documents. Attachments are listed with their file name, size and upload time, and can be downloaded by the analyst at any time and by the requester once the request is completed. Files are selected first and uploaded as a batch, so an analyst assembling several pieces of evidence can review the set before committing it. The comment carries the name of the analyst and the time it was recorded, so it is always clear who answered and when. The comment and the attachments can be saved repeatedly while the request is in progress, and the requester sees them only once the request is completed. Before the analyst starts the explanation the section is read only, and Complete is not available until a comment is saved and at least one document is attached.

**Where the work happens.** The explanation itself is not produced by the application. The analyst prepares it outside the system, against the trace identifier, the evaluation and the run details the request carries, and returns here to record the outcome. The application keeps the whole chain: a question asked by a named person at a known time, bound to one specific evaluation, answered by a named analyst, with the evidence attached and retained. The status of a request is changed here, beside the status in the request details, through the transition available at that step. The request list only shows it.

![GNOTHEIA AGENT POLYCONTEXT - EXPLANATION REQUEST DETAIL](media/gnotheiaagent-explainability-request-detail.png)

*Explanation request detail showing request identity and status, the question as the requester stated it, the analyst's comment on the result, and the attached explanation documents.*

---

## Technical Notes

The GNOTHEIA AGENT communicates with the GNOTHEIA backend exclusively through the Service Integration layer, which exposes REST web services for all operations: Polycontext retrieval and versioning, evaluation triggering, fraud evaluation, HITL feedback submission, rules management, reference data and feedback-catalogue administration, and explanation requests. The GNOTHEIA AGENT does not access the GNOTHEIA database directly. Authentication and session management are handled by Keycloak using the OpenID Connect protocol, ensuring that all user actions are attributable and auditable.

Validation rules enforced in the user interface, such as the number of feedback reasons permitted or their validity, are enforced equally at the service layer, so that the interface is not the only place in which they hold.

Every evaluation records the trace identifier, model, rule set and prompt template with which it ran. These values are what make an assessment reconstructable after the fact, and they are surfaced in the claim detail view for that purpose. A fraud evaluation is stored as an evaluation of its own type, so that it is counted apart from the assessment in the observability platform and is never mixed with it.

---

## Terms Used in This Document

| Term | Meaning |
|---|---|
| POLYCONTEXT | The structured claim context assembled inside the GNOTHEIA boundary: claim and policy metadata, the normalized claim documents, the applicable SBVR rules, and the evaluation and review state. |
| POLYCONTEXT version | The state of that context at the point at which a given set of documents was available. A new version is created when new documents are filed, not when an evaluation is run. |
| Evaluation | One assessment of one POLYCONTEXT version by the configured AI model. A version may have several evaluations, each with its own execution identifier and its own evaluation context. |
| SBVR rule | A business rule stated in Semantics of Business Vocabulary and Business Rules form, derived from policy conditions or legislation, and evaluated one at a time against the claim context. |
| Gate | The point in claim handling at which a rule is evaluated: First Notification of Loss, Claim Registration, Claim Assessment or Fraud Indication. |
| Verdict | The outcome of one rule against one claim context: passed, failed or unresolvable. |
| HITL feedback | A voluntary observation recorded by a claims handler on an assessment, classified against the feedback-reason catalogue and stored with the evaluation it responds to. |
| Trace identifier | The identifier linking a displayed assessment to the system log of the run that produced it. |
| Model inference environment | The runtime parameters and deployment specifications recorded with an evaluation, describing the conditions under which the assessment was produced. |
| Explanation request | A registered request for an explanation of how the model arrived at a particular recommendation, handled along the Automated Explanation path defined by Protocol 5. |
| Fraud request | An explanation request bound to a fraud evaluation, seen only by the Fraud Specialist who raised it and by the Explainability Analyst. |
| Rule set | The set a rule belongs to, Claim assessment or Fraud indicators. It decides which kind of evaluation selects the rule. |
| Fraud evaluation | A separate evaluation of a POLYCONTEXT version against the fraud indicator rules, started and read only by the Fraud Specialist. |
| Fraud indicator | A circumstance in the file that deserves a closer look. It is not a finding of fraud. |
