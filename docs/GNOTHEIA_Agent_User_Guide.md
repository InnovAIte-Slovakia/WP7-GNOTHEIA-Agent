# GNOTHEIA AGENT: User Guide

| | |
|---|---|
| **Document** | GNOTHEIA AGENT, User Guide |
| **Version** | 3.1 |
| **Date** | 26 November 2026 |
| **Applies to** | GNOTHEIA AGENT release 1.0 |
| **Prepared by** | Business Analysis, Gratex International |
| **Programme** | InnovAIte, work package WP7, GNOTHEIA ECOSYSTEM |

### Version history

| Version | Date | Changes |
|---|---|---|
| 1.0 | 15 October 2026 | First issue |
| 2.0 | 17 November 2026 | Claim Records list shows one row per claim with its current version and creation date (chapter 6). Documents of a version are listed cumulatively (chapter 10). Version history shows the number of documents, observations and evaluations (12.2). Save As is available to the Claim Assessor only (4.4, 15, 27.2). Explanation requests: claim and version in the list, status changed on the request detail next to the status, result editable only in progress, Complete requires an attachment and Cancel a reason (19 to 22, 27.5). Feedback reason catalogue without position and usage count (26). Risk group chosen in the categorization of a rule, reference data catalogues as independent tags with code and name, gate and source document as fixed lists (24.2, 24.3, 25). Explanation result saved repeatedly while in progress and shown to the requester once completed, Complete requires a saved comment and an attachment (16.3, 21) |
| 3.0 | 19 November 2026 | Save As is available to everyone who can open the claim detail, the Administrator included (4.4, 15, 27.2). Versions shown by code and order, for example PCV-26-00004808 · v11 (6). Documentation link in the footer opens this guide (4.3). Result section of an initial explanation request reminds the analyst to start the explanation (20). Active rule edited directly with each save kept in history, rule deactivation as a final state, order derived from the gate (24.2, 24.4, 24.5, 28). Reference data items renamed and disabled instead of deleted (25). Saved record carries the model, prompt template and trace identifier and no longer lists explanation requests (15). Claim header shows the number of explanation requests of the claim as a link to the filtered request list, and the list is searched by claim number (16.3, 19, 27.2) |
| 3.1 | 26 November 2026 | A new rule is active as soon as it is saved, there is no Work in Progress state (24.2 to 24.4, 27). Gate is mandatory (24.2). Deactivating a rule requires a reason (24.5). Screens added to 9.3, 10, 19, 20, 24.1, 24.4, 25 and 26, and the note on screenshots updated (1.3) |

---

## Contents

| Part | Chapters | For |
|---|---|---|
| I. Before you start | 1 to 4 | Everyone |
| II. Working a claim | 5 to 17 | Claim Assessor |
| III. Answering explanation requests | 18 to 22 | Explainability Analyst |
| IV. Maintaining rules and data | 23 to 26 | Administrator |
| V. Reference | 27 to 31 | Everyone |

---

# Part I. Before you start

## 1. About this guide

### 1.1 Who this guide is for

This guide is written for the people who use the GNOTHEIA AGENT in their daily work.

| If you are | Read |
|---|---|
| A claims adjuster assessing property claims | Parts I, II and V |
| An explainability analyst answering questions about model results | Parts I, III and V |
| An administrator maintaining the rule base and the catalogues | Parts I, IV and V |

Part I is short and applies to everyone. Do not skip chapter 3, even if you are in a hurry. It explains four ideas that the whole application is built on, and the application is difficult to use correctly without them.

### 1.2 How to use this guide

Part II is written as a sequence of work rather than as a tour of the screens. Read it once from start to finish and you will know how a claim is worked. After that, use Part V, which is organized for looking things up.

Where a passage tells you what the application does, it is written plainly. Where it tells you what to do with what you see, it is marked as guidance. Both matter. The second kind is the part your colleagues learned the hard way.

### 1.3 A note on the screenshots

This guide shows a screen only where seeing it helps you find your way. Everything a screen contains is also written out, in the chapter that covers it and again in the reference in Part V, so nothing is carried by a picture alone.

The screens shown carry illustrative data. Claim and policy numbers, names, dates, model identifiers and counts are examples. They demonstrate the shape of a screen and nothing else. Your screens will show your own claims.

---

## 2. What the GNOTHEIA AGENT does

### 2.1 In short

The GNOTHEIA AGENT assembles everything known about a property claim in one place, checks it against the obligations that the policy conditions and the applicable legislation impose, and tells you, rule by rule, what the file supports, what it contradicts and what it does not settle.

It does this so that you do not have to reconstruct the same set of obligations from the product conditions for every claim, and so that what the assessment rests on is visible rather than taken on trust.

### 2.2 What it does not do

**The GNOTHEIA AGENT does not decide claims.** It produces a recommendation. The decision is yours, and you record it in the claim system as you always have.

This is not a formality of wording. The application is deliberately built so that it cannot decide. It carries no overall verdict, no approval, no rejection and no score. It gives you findings and the evidence behind them, and it stops there.

Three further things it does not do.

It does not change the status of a claim, open it, close it or settle it. All of that stays in the claim system of the insurer.

It does not communicate with the claimant. Nothing you do here reaches a customer.

It does not hold your documents. Documents come from the document management of the insurer. The application shows them.

### 2.3 Your responsibility

Because the application recommends and you decide, the responsibility for the decision stays with you, exactly as it did before. What changes is that you now have the basis of the assessment in front of you and that your inspection of it leaves a trace.

Two practical consequences follow.

A finding you disagree with is not a finding you have to follow. If the assessment is wrong, record that it is wrong, see chapter 14, and decide as your professional judgment requires.

A finding you accept without checking is still your finding. The application makes the evidence reachable in one click precisely so that accepting a conclusion is a decision you make rather than one you fall into.

---

## 3. Concepts you need

Four ideas, and the application makes sense once you hold them.

### 3.1 A claim, a version and an evaluation are three different things

| Term | What it is |
|---|---|
| **Claim** | One insurance claim. It exists once, and it carries the claim and policy data that the claim system of the insurer supplies |
| **Version** | The state of the claim file at one point in time. A version is created when new documents arrive for the claim |
| **Evaluation** | One assessment of one version. A version can be assessed several times |

Read that again in a sentence. One claim has several versions as documents arrive, and each version can have several evaluations.

### 3.2 A new version comes from documents, not from evaluation

Running an evaluation assesses the version you are looking at. It does not create a new one. A new version appears only when new material is filed for the claim, because that is the moment at which what is being assessed changes.

Versions are cumulative. Evaluating the third version takes into account every document received from the first version onwards, not only the ones that arrived most recently. You do not lose anything by moving to a newer version.

### 3.3 The same version can be assessed more than once

There are three ordinary reasons for a second evaluation of the same version.

You recorded an observation on the assessment, which automatically starts a new one, see chapter 14.

The rule base has changed since the first evaluation.

The model or its configuration has changed.

Each evaluation keeps its own context, its own verdicts and its own record of the conditions it ran under. An earlier evaluation is never overwritten, so you can always go back and see what was concluded at the time.

### 3.4 The three verdicts, and why one of them matters more than you expect

Every rule evaluated against a claim gets one of three verdicts.

| Verdict | Meaning |
|---|---|
| **Passed** | The evidence in the file shows that the condition of the rule is satisfied |
| **Failed** | The evidence shows that the condition of the rule is violated |
| **Unresolvable** | Neither conclusion can be reached without assuming something the file does not say |

**Unresolvable is a statement about the file, not about the claim.** It is set in four situations.

1. The file holds nothing relevant to the subject or the condition of the rule.
2. Something is there, but it is ambiguous or incomplete, so a definite answer would require an assumption.
3. More information than was provided would be needed to decide with confidence.
4. The rule is satisfied only vacuously, because the thing it applies to does not occur in this claim at all.

> **Guidance.** Unresolvable is normally the most frequent outcome, and this is expected rather than a sign that something went wrong. A claim file is assembled over time, and at first notification most obligations simply cannot be settled from what is available. Unresolvable is not a weak failure and it is not a defect in the rule. It is the list of what you still need. Reading it as a negative verdict inverts the meaning of the whole assessment.

The **Missing information** section of the recommendation is built from exactly these rules. That is where the practical value of the verdict is.

### 3.5 What is recorded about your work

Everything you do that changes something is recorded with your name and the time. That includes starting an evaluation, recording an observation, raising a question about a result and, for administrators, every change to a rule or a catalogue.

Every assessment also keeps the model, the rule set, the prompt template and the conditions it ran under. This is why an assessment made two months ago is still shown with the configuration that produced it, and not with the one in place today.

---

## 4. Signing in and finding your way

### 4.1 Signing in

Open the application and sign in with your usual company account. You do not create a separate account for the GNOTHEIA AGENT, and you do not maintain a separate password.

What you see after signing in depends on the role you hold. If you hold more than one, you see more than one workspace.

### 4.2 The header

The header is present on every screen.

| Element | What it does |
|---|---|
| **Search** | Finds a claim directly by claim number or policy number, without going through the list |
| **Explainability** | Opens the explanation request workspace. Shown only if your role has access to it |
| **Settings** | Opens Rules and Data Management. Shown only to administrators |
| **Your name and the date** | The account you are signed in with and the date of your session |

If you do not see an icon that a colleague has, it is because your role does not include that workspace. Nothing is hidden behind a disabled button.

### 4.3 The footer

The footer shows the state of the system and the identifier of the model currently in production. The **Documentation** link opens this guide.

> **Guidance.** The model named in the footer is the one in production today. It is not necessarily the model that produced the assessment you are looking at. The model that produced an assessment is always stated in the evaluation context of that claim, see chapter 9. When you report a problem, quote the one from the claim, not the one from the footer.

### 4.4 Your role decides what you see

| Role | What you work with |
|---|---|
| **Claim Assessor** | Claims, their assessments, documents, rule verdicts and your own feedback. You can save the assessment as a record for the claim file, raise a question about a result and collect the answer |
| **Explainability Analyst** | Explanation requests from all users. You take them up, prepare the explanation and record the result |
| **Administrator** | The rule base, the insurance reference data and the feedback reason catalogue. You can also open claims and save the assessment as a record |

---

# Part II. Working a claim

*This part is for the Claim Assessor.*

## 5. Your working sequence

A claim is worked in the same order every time. The chapters that follow take the steps one by one.

| Step | What you do | Chapter |
|---|---|---|
| 1 | Find the claim and open it | 6 and 7 |
| 2 | Read the recommendation | 8 |
| 3 | Check where the assessment came from | 9 |
| 4 | Inspect the documents | 10 |
| 5 | Go through the rules | 11 |
| 6 | Compare against earlier versions and runs, if there are any | 12 |
| 7 | Run a new evaluation, if the file has moved on | 13 |
| 8 | Record what the system got wrong, if anything | 14 |
| 9 | Save the assessment into the claim file, if you need the record | 15 |
| 10 | Ask for an explanation, if a result is not understandable | 16 |
| 11 | Decide the claim in the claim system | 17 |

Steps 6 to 10 are optional and the order of steps 2 to 5 is yours. Step 11 is the one that is never optional and never happens here.

## 6. Finding work

### 6.1 The claim records list

After signing in you land on Claim Records. This is the list of the claims you have access to.

![Claim records](media/gnotheiaagent-homescreen.png)

**One row is one claim.** However many versions a claim has, it appears once, and the row carries its current version, being the one most recently received. Earlier versions are not in this list. To see how a claim developed, open it and use the version history, see chapter 12.

### 6.2 What the columns tell you

| Column | Meaning |
|---|---|
| **Claim ID** | The claim number from the claim system |
| **Policy ID** | The policy the claim was raised against |
| **Current version** | The most recent version of the claim, shown by its code and its order within the claim, for example PCV-26-00004808 · v11. The code identifies the version and can be copied. The order tells you it is the eleventh version of that claim |
| **Creation date** | When that version was received. The list is ordered by this |
| **Status** | *Evaluated* if the current version has been assessed, *Ready to Evaluate* if it has been assembled but not yet assessed |
| **Detail** | Opens the current version |

### 6.3 Sorting and paging

The list is ordered by creation date, newest first, so the claims that most recently received material are at the top. You can also sort by claim number and by policy number.

| To see | Sort by |
|---|---|
| The claims that most recently received material | Creation date, descending |
| Claims whose current version is not yet assessed | Status |
| All versions of one claim | Open the claim and use the version history, chapter 12 |

You cannot order the list by the date an assessment was run, and that is deliberate. A version assessed again weeks later would otherwise float above claims that are genuinely newer.

The list is paginated. Change the page size at the bottom of the list, and use Refresh when you are expecting new material to arrive for a claim you are watching.

### 6.4 Finding a claim directly

If you already have a claim number, a policy number or a version code, type it into the search field in the header. You do not have to find it in the list.

If nothing comes back, either the record does not exist or it is not one you have access to. The application does not distinguish the two cases, deliberately.

## 7. Opening a claim

Choose Detail on a row. The claim opens with its most recent evaluation displayed.

![Claim detail](media/gnotheiaagent-polycontext.png)

Everything on this screen belongs to one version and one evaluation. The header names the claim and carries the trace identifier of the displayed run, which you can copy.

The sections below the header follow the order of the work. The ones that carry volume, being the documents, the rule verdicts, the feedback and the two histories, are collapsed. Their counts are visible while they are collapsed, so you can see whether there is anything in them before you open them.

> **Guidance.** If the version has not been evaluated, the detail opens without an assessment and offers to evaluate it. This is normal. Evaluation is voluntary and nothing obliges you to run it before you handle the claim.

## 8. Reading the recommendation

### 8.1 The notice

The card opens with a notice stating that this is a recommendation and not a decision. It is always there, it cannot be edited and it cannot be dismissed. It accompanies the recommendation in every output that leaves the application.

### 8.2 The counts

Four numbers follow. Total rules, and how many of them passed, failed and remained unresolved.

> **Guidance.** Do not add unresolved to failed. They mean different things, see 3.4, and the application keeps them apart for that reason. A claim with forty five unresolved rules and no failures is not a problem claim. It is a claim whose file is not complete yet.

### 8.3 The three sections

| Section | What it tells you |
|---|---|
| **Summary** | What the evaluation established, by area of the assessment |
| **Missing information** | What it could not resolve, and what would be needed to resolve it |
| **Recommendations** | The specific actions you may want to consider |

Missing information is the section that usually generates your next action on the claim. It is derived from the unresolved rules, so it names the evidence rather than describing a feeling of uncertainty.

### 8.4 When the assessment carries a reservation

The claim, the policy and the documents are given to the model as facts it must not change. If what came back differs from what was sent, the card says that the assessment was produced with reservations.

> **Guidance.** Treat such an assessment with more care than usual and inspect the rules individually. A model that altered its input may also have reasoned from the altered version. If the difference matters, record it as feedback, see chapter 14, and consider asking for an explanation, see chapter 16.

### 8.5 What the card deliberately does not tell you

There is no overall verdict, no status badge and no score. The conclusion is drawn by you from the material presented. If you find yourself looking for a single number that tells you whether to pay, that number does not exist here and will not be added.

## 9. Checking where the assessment came from

### 9.1 The evaluation context

The evaluation context states which record you are looking at and what produced it.

| Field | Meaning |
|---|---|
| **Version and evaluation** | Which version, and which run within that version |
| **Data as of** | The date as of which the assembled data is valid |
| **Evaluation date** | When the run happened |
| **Trace ID** | The identifier that ties this assessment to the system log |
| **Model, rule set, prompt template** | What produced the assessment |

All of these are bound to the run on screen. Load an earlier evaluation and all of them change with it. An assessment made weeks ago is never described in terms of today's configuration.

> **Guidance.** The trace identifier is the single most useful thing you can give to support. Copy it into every question you raise about a result.

### 9.2 The inference environment

Beside the model identifier there is a help control. It opens the conditions under which this particular assessment was produced.

*Screenshot not included in the public release.*

Six lines, each a plain statement with the figures behind it.

| Line | What it answers |
|---|---|
| **Model** | Which model answered |
| **Deployment** | Where it runs and under what provider |
| **Repeatable** | Whether running the same assessment again would be expected to give the same result |
| **Input** | Whether the whole claim context fitted into what the model can read at once |
| **Output** | Whether the answer was cut off by the length limit |
| **Run** | How the run ended, how long it took and whether it passed the immutability check |

### 9.3 The audit detail

**Show more (audit detail)** opens the recorded values themselves, grouped by model identity, deployment, runtime configuration, the parameters the application sent, the limits and capabilities of the model, and the record of the run.

*Screenshot not included in the public release.*

Where a recorded value and the conditions of the run do not agree, the group carries a short note saying so. A requested length limit above what the model can return, a parameter that departs from the backend default and a capability the model offers but the pipeline does not use are all noted here.

### 9.4 When to look at this

Most of the time you do not need to. Open it in three situations.

Two evaluations of the same version gave different results and you want to know whether the conditions changed or the evidence did.

The assessment looks wrong in a way that is hard to pin to any single rule.

You are preparing a question for the explainability analyst, see chapter 16, or answering a question from audit.

## 10. Inspecting the documents

The Polycontext version documents section lists the documents of the claim as they stood at this version, with the file name, the type and when it was filed. The list is cumulative, so it shows everything received from the first version up to and including this one, not only what arrived with the latest one. That is also the material the evaluation of this version was given.

Selecting a document opens its content over the claim. Close it and you are back where you were.

![Document opened over the claim detail](media/gnotheiaagent-document-panel.png)

Where the intake derived attributes from a document, they are shown with it. For a photograph this includes when it was taken and where.

> **Guidance.** The capture time and location of a photograph are evidence in their own right. A photograph of damage taken three weeks before the stated date of loss, or two hundred kilometres from the insured address, is a finding that no rule will produce for you.

The list shows the documents as they were received. The text extracts the system prepares in order to evaluate them are a processing step and are not listed as documents of the claim.

## 11. Going through the rules

### 11.1 What an entry shows

The Rules evaluation section lists every rule that was applied to this claim. For each one you see the rule identifier, the formal requirement as it is written, the verdict and the reasoning entries that led to it.

### 11.2 Reading the reasoning

The reasoning entries are the point of this section. They state which evidence the model considered and how it bore on the rule. A verdict without its reasoning would have to be taken on trust, which is the situation this application exists to remove.

> **Guidance.** Check the reasoning on three kinds of rule. Every failed rule, because a failure drives a decision. Any passed rule whose subject matter surprises you. And the unresolved rules that concern evidence you believe is in the file, because that combination usually means either a document was read incorrectly or a required document is not where you think it is.

### 11.3 Working with the unresolved rules

In a typical claim most rules are unresolved, see 3.4. They are not noise. Read them as a worklist.

| What the unresolved rule says | What it usually means for you |
|---|---|
| Nothing relevant in the file | The evidence has not arrived yet. It belongs in your next request to the claimant or to an expert |
| Information present but ambiguous | Something in the file is unclear and a clarification will settle it |
| More information needed | A specific document or statement is missing |
| Satisfied only vacuously | The rule concerns something this claim does not involve. Usually safe to pass over |

When the missing evidence arrives, it is filed as a new version and a new evaluation of that version will resolve what it can.

## 12. Comparing versions and evaluations

### 12.1 Evaluation history of the version

This section lists the runs of the version you are looking at, each with its execution number, its position within the version, when it ran and who started it. Choose one and the whole screen loads that run, including its context, its verdicts and its conditions.

> **Guidance.** This is how you answer the question that comes up most often after feedback. The second run of the version was given your observation and the first was not. If the two differ, the difference is attributable to that observation.

### 12.2 Version history of the claim

This section lists the versions of the claim, each with when it was received, the name it was filed under and the channel it came through. A quick detail beside each version gives the number of documents up to that version, the number of observations and the number of evaluations. Choose one and the claim loads at that version, with its own evaluations.

> **Guidance.** If a result changed between two versions, look first at what documents the newer version added. A version is created by documents, so the difference between two versions is always material, never a setting.

## 13. Running an evaluation

Choose **Evaluate** in the claim header. The run happens in the background and you do not have to wait on the screen. When it finishes, the new assessment becomes the displayed one and the previous runs remain available in the evaluation history.

Run an evaluation when new documents have arrived for the version, when you know the rule base has changed, or when a previous run failed.

A new run does not create a new version. It adds an assessment to the version you are on, see 3.2.

> **Guidance.** There is no benefit in running an evaluation twice in a row on an unchanged file with no feedback. You will get a comparable result and two records instead of one.

## 14. Recording feedback

This is the chapter that decides whether the system gets better. It is also the shortest piece of work in the whole process and the easiest one to skip.

### 14.1 When to record an observation

Record one whenever the assessment was wrong or incomplete in a way you can name.

| Situation | Worth recording |
|---|---|
| A rule was applied that has nothing to do with this claim | Yes |
| A rule was marked unresolved although the answer is in the file | Yes, and say which document holds it |
| A document was read incorrectly | Yes, and say what it actually says |
| A required document was missed | Yes |
| The recommendation does not follow from the findings | Yes |
| You simply disagree with the outcome on professional grounds | Yes, and say on what grounds |
| The assessment was correct and complete | No. Silence is the normal case |

### 14.2 Writing a useful observation

An observation is read later by someone who does not have this claim in front of them. Three sentences of specifics are worth ten of impression.

| Instead of | Write |
|---|---|
| The assessment is wrong | Rule RUL-001490 was marked unresolved. The invoice on page 2 of damage_calculation_011.pdf states the access cost separately |
| Missing documents | The expert report is in the file as document 3. The evaluation did not take it into account |
| Bad recommendation | The recommendation asks for proof of ownership. The policy schedule in version 1 already carries it |

Name the rule, name the document and say what it says. That is the whole technique.

### 14.3 Choosing the reasons

Alongside the text you choose between one and three reasons from the catalogue.

![Reason selection](media/gnotheiaagent-hitl-reason-picker.png)

The reasons are grouped by the part of the system your observation concerns.

| Group | Use it when the problem is in |
|---|---|
| **Documents** | What was filed or what was read from it |
| **Rules** | Which rules were applied or how they were evaluated |
| **Data and context** | The claim or policy data the system worked with |
| **Output** | The wording or the logic of the recommendation itself |
| **Other** | None of the above. A written description is required |

The full list with guidance on each entry is in chapter 29.

> **Guidance.** Nothing is pre selected and the list is not filtered by the content of your claim. Both of those are deliberate. The classification is what turns individual complaints into a countable pattern, so choose the group that matches where the system actually went wrong, not the one that describes how the claim feels. If a document was misread and that is why a rule failed, the problem is in Documents, not in Rules.

### 14.4 What happens when you send

The control is labelled **Send and evaluate**, because it does both.

1. Your observation is recorded against the evaluation you are looking at, together with the version and the wording of the recommendation it concerns.
2. A new evaluation of the same version starts, with your observation included in the input.
3. When it finishes, the new assessment is displayed. The previous one remains in the evaluation history.

**Only your most recent observation on the version reaches the model.** The first evaluation of a version always runs without feedback, because feedback is a response to a result. Every later run of that version is given the latest observation and only that one. This keeps the instruction to the model single and current instead of an accumulating list, some of which has already been addressed.

All your observations remain stored and visible in the claim. The restriction concerns only what is submitted to the model.

### 14.5 Carrying a point forward

Observations do not travel to a new version. When documents arrive and a new version is created, its first evaluation again runs without feedback.

If a point is still relevant, open the earlier observation and copy it into a new one. Adjust the wording and send it. This is deliberate, because carrying every earlier remark forward automatically would resend points that have since been fixed.

### 14.6 What feedback is not

Recording an observation is not a decision on the claim and it is not a claim closure. It has no effect in the claim system of the insurer and no effect on the claimant. It is a professional statement about the quality of an assessment, nothing more and nothing less.

### 14.7 Reading what others have recorded

The feedback section lists the observations recorded on the claim, each with who wrote it, when, and against which version and evaluation. Filter by reason to see one kind of observation.

> **Guidance.** Before you record an observation, look at what is already there. If a colleague recorded the same point on an earlier version, copying theirs forward is faster and keeps the wording consistent.

## 15. Saving the assessment for the claim file

Choose **Save As** in the claim header. The application produces a document covering the version and the evaluation you are looking at. Save As is available to everyone who can open the claim detail.

The record contains, in a fixed order, the evaluation context with the model, the model that served the call, the prompt template and the trace identifier, the recommendation, the claim details, the policy details, the documents of the version, every rule verdict with its reasoning, the feedback recorded against the evaluation, the evaluation history of the version and the version history of the claim. Explanation requests are not part of the record. It opens with the same notice that the content is a recommendation and not a decision, and it states who produced it and when.

The file is named so that it identifies itself, in the form `polycontext_<claim>_<version>_E<n>_<date-time>.pdf`.

> **Guidance.** The record fixes what the system knew and concluded at one moment. Produce it when you are about to decide, not weeks afterwards, and file it with the claim. What you then do with it is your own process. The record is not a decision document and should not be filed as one.

## 16. Asking for an explanation

### 16.1 When this is the right step

Use an explanation request when a result cannot be understood from the reasoning on screen. Typical cases are a verdict that contradicts the evidence you can see, two runs of the same version that differ without an obvious cause, and a question from audit or from a complaint that you cannot answer from the claim detail alone.

It is not the right step for a result you simply disagree with. That is feedback, see chapter 14.

### 16.2 Raising the request

Choose **Explain** in the claim header. You are asked what you need explained.

State the question concretely. A request is not created without one, because an explanation that does not answer a stated question helps nobody. The question cannot be edited afterwards, including by the analyst, because the answer will be judged against it.

| Instead of | Write |
|---|---|
| Why is this wrong | Why was RUL-001203 marked failed when the policy schedule shows the building sum insured as sufficient |
| Explain the result | The second run of version PCV-26-00004801 reversed the verdict on RUL-001490. The file did not change. What drove the reversal |

The request is bound to the exact evaluation you were looking at, not to the version, because each run calls for its own explanation.

### 16.3 Following it

The claim header then shows how many explanation requests the claim has, for example **3 requests**, counted across all its versions and evaluations. Choosing it opens the request list filtered to this claim, where you see each request with its version, its status and a link to its detail. A claim with no request shows no link.

You see your own requests and no one else's.

While the request is initial or in progress you see its status, not the analyst's work. The comment and the documents appear once the request is completed. If it is cancelled, you see the reason instead.

### 16.4 Collecting the answer

When the request is completed, open it. You will find the question as you wrote it, the comment the analyst recorded and the explanation itself as one or more attached documents, which you can download.

If the request was cancelled, the reason is stated.

## 17. Deciding the claim

The application has no step for this and never will. When you have what you need, decide the claim and record the decision in the claim system of the insurer exactly as you did before the GNOTHEIA AGENT existed.

What has changed is what sits behind that decision. The assessment, the evidence you inspected, the questions you raised and the observations you recorded are all retained and attributable. If the decision is questioned in a year, that record is what answers the question.

---

# Part III. Answering explanation requests

*This part is for the Explainability Analyst.*

## 18. Your role

You answer questions about how a model result came about. Claims adjusters and administrators raise the questions. You take them up, prepare the explanation outside the application and record the result here.

You are the only role that can change the status of a request, write the result comment or manage attachments. The application never advances a request on its own.

**The application does not produce explanations.** It registers the question, holds everything you need in order to answer it and keeps the answer bound to the run it concerns. The explanation itself is your work, done with your own tools.

## 19. The request list

Open Explainability from the header.

![Explanation request list](media/gnotheiaagent-explainability-workspace.png)

The list shows each request with its identifier, the claim, the polycontext version and evaluation it concerns, when it was raised, who raised it, its current status and when it was resolved. The list only shows the status. You change it on the request detail.

Search by claim number, and filter by status and by date range. You see every request. The adjuster who raised a request sees only their own.

## 20. Taking up a request

Open the request. Before you start, you have everything the question rests on, read only.

![Explanation request detail](media/gnotheiaagent-explainability-request-detail.png)

| Section | What it gives you |
|---|---|
| **Request details** | The request identifier, the claim number and the version code, when it was raised and its current status with the actions available at that step. The claim identifier links back to the claim detail |
| **Requester** | The question exactly as it was written, with the name and the time. You can copy it, which is how you carry it into whatever tool you prepare the explanation in |
| **Run details** | The evaluation, the trace identifier, the model, the rule set, the prompt template and the inference environment of that run |

Choose **Start explanation**, next to the status in Request details. The request moves to in progress and the transition is recorded with your name and the time. Until you do, the result section is read only and reminds you to choose Start explanation.

> **Guidance.** Take up a request only when you are going to work on it. The status is what tells the requester whether anyone has picked up their question.

## 21. Preparing and recording the result

Prepare the explanation outside the application, working from the trace identifier and the run details the request carries.

When it is ready, come back to the request.

1. Write a comment setting out what the explanation established and save it. The comment carries your name and the time, so it is always clear who answered.
2. Select the documents that make up the explanation and upload them as a batch. Selecting first and uploading together lets you review the whole set before you commit it.
3. Choose **Complete**.

You can write the comment and upload documents only while the request is in progress, and you can save them as often as you need, so the work can continue over several days. The requester does not see them until you complete the request. A request cannot be completed without a saved comment and at least one attached document, so **Complete** is not available until both are in place. Once it is completed, the comment and the attachments are fixed and cannot be changed.

Attachments are delivered as downloads and are accepted only in formats that do not execute in a browser.

> **Guidance.** In line with the operating protocol, an explanation is expected to set out the input submitted to the model, the business rules applied before and after inference, the model output, the contribution of individual inputs to individual output tokens, a consistency check of the computation and the trace identifier linking the explanation back to the original prediction. Because the document leaves the application, it carries the recommendation notice like every other output.

## 22. Cancelling a request

If no explanation will be produced, choose **Cancel** next to the status in Request details and state why in the dialog that opens. A request cannot be cancelled without a reason, and the reason is shown to the requester. Cancel is available while the request is initial or in progress.

Cancel a request when the question cannot be answered from what was recorded, when it duplicates another request, or when it is outside the scope of the explanation path. Do not cancel a request simply because it is difficult.

---

# Part IV. Maintaining rules and data

*This part is for the Administrator.*

## 23. Your role and what rests on it

You maintain three things. The SBVR rule base, the insurance reference data that scopes the rules, and the catalogue of feedback reasons.

Be clear about what that means in practice. **The rule base is the set of obligations every claim is assessed against.** If a rule is missing, no assessment will mention it. If a rule is scoped wrongly, it will either be applied to claims it does not belong to or silently left out of claims it does. Neither produces an error message. Both produce assessments that look perfectly normal and cover the wrong ground.

This is the one area of the application where a mistake is invisible to the person it affects.

## 24. Rules management

Open Settings in the header and choose Rules Management.

![Rule catalogue](media/gnotheiaagent-rules-management.png)

### 24.1 Finding a rule

The catalogue shows the identifier, a preview of the rule text, the product the rule is scoped to and the date from which it is valid.

Search within the rule text, and filter by product, coverage and insured subject. With several hundred rules, the filters are faster than scrolling.

### 24.2 Creating a rule

Choose **Create new rule**.

![Create rule](media/gnotheiaagent-create-rule.png)

The form has two groups. Categorization answers when the rule applies. Source and context answers what it says and where it came from.

| Group | Field | What to put in it |
|---|---|---|
| Categorization | Product code | The product the rule is limited to. Leave empty if it applies to all |
| Categorization | Coverage type | The coverage within that product |
| Categorization | Insured subject | The insured subject the rule concerns |
| Categorization | Risk group | The group the rule belongs to. It helps you organise rules and is not used when rules are selected for a claim |
| Categorization | Risk | The risk the rule addresses |
| Source and context | Rule text | The formal statement of the obligation. Mandatory |
| Source and context | Valid from, Valid to | The period in which this version is in force |
| Source and context | Source document | The document the rule was extracted from. Mandatory |
| Source and context | Business Id | The identity of the rule across all its versions. Mandatory |
| Source and context | Gate | The point in claim handling at which the rule is evaluated. Mandatory. It also sets the order of evaluation |
| Source and context | Status | The workflow state of the version |

When you save, the rule becomes active at once and is applied to evaluations from then on. There is no draft state, so check the text and the categorization before you save.

### 24.3 Scoping, and the mistake to avoid

Each scoping field holds at most one value and none of them is mandatory. The fields are independent, so each list offers the whole catalogue and you can combine the values as the obligation requires. At evaluation time the product, coverage, insured subject and risk are matched against the claim, and only rules whose scoping matches are applied.

Because the application does not check the combination, it will let you save a rule for a risk that the product does not cover at all. Such a rule never matches a claim. Check the combination against the product conditions before you save the rule, because it is applied to claims as soon as it is saved.

> **Guidance.** A rule with no scoping at all is a general rule and is applied to every claim in the system. That is occasionally what you want and usually not. Before you leave the categorization empty, ask yourself whether the obligation really holds for every product, every coverage, every insured subject and every risk. If the answer is no, scope it.

The second mistake is the opposite one. Scoping a rule more narrowly than the obligation actually is means the rule quietly disappears from claims it should have governed. Scope to what the product conditions say, not to the claim you happen to be looking at.

### 24.4 Changing a rule that is already active

An active rule is changed directly.

1. Open the rule and choose **Edit**.
2. Change what needs changing: the rule text, the categorization, the source document, the gate or the validity. The business identifier stays as it is.
3. Save. The changed rule becomes the new active version and the version before it moves to History.

You do not enter the order of evaluation. It follows from the gate you choose.

![Active rule with the Workflow and Edit actions](media/gnotheiaagent-edit-rule.png)

| State | What it means |
|---|---|
| **Active** | The version currently in force. Selected by evaluations. Editable, and every save creates a new version |
| **History** | A previously active version, superseded. Retained and readable |
| **Deactivated** | A rule withdrawn from use. Final. No longer selected by evaluations, but retained and readable |

Only one active version of a rule exists at a time.

> **Guidance.** The reason for all of this is reconstruction. An assessment made in March has to remain readable against the rules that were in force in March. That is why every save of an active rule keeps the version before it in History. Without that, every past assessment would become indefensible the moment you corrected a typo.

### 24.5 What you must not do

Rules are never deleted, because past assessments refer to them. If an obligation no longer applies, open the active rule, choose **Deactivate** in Workflow and state the reason in the dialog that opens. A rule cannot be deactivated without a reason, and the reason stays with the rule. Deactivation is final. The rule is no longer applied to new claims, it cannot be reactivated, and it stays readable for past assessments. If you need the obligation again, create a new rule.

A new rule may use the business identifier of a deactivated rule. Do so only when it carries the same obligation. The identifier is what ties versions together, and using it for a different obligation merges two different rules into one history.

Do not change the scoping of an active rule in order to fix a single claim. If the rule was applied where it should not have been, the scoping was wrong for every claim, and that is what you are correcting.

## 25. Reference data

The Reference Data tab holds the controlled vocabularies that the rule scoping is built from.

![Reference data catalogue](media/gnotheiaagent-reference-data.png)

| Catalogue | What it holds |
|---|---|
| **Product** | The insurance products |
| **Coverage** | The coverage types |
| **Insured subject** | The insured entities and objects |
| **Risk group** | Groups by which rules are organised, such as fire or water |
| **Risk** | The specific risks |

Each catalogue item has a code, a name and a Disabled flag. The catalogues are not linked to one another. How a product, its coverages, insured subjects and risks fit together is expressed on each rule, by the combination you choose in its categorization.

The gate and the source document you choose on a rule are fixed lists. They are not maintained in Reference Data.

You can add an item, correct the name of an existing one, and disable or enable it again. The code of an existing item cannot be changed and items are never deleted. A disabled item is no longer offered when you create or edit a rule. Rules that already carry it keep it and are applied exactly as before.

Items that are synchronized from the product configuration of the insurer are read only. They are maintained in the system they come from.

> **Guidance.** Treat a change here as a change to rule selection, because that is what it is. Rules are matched to claims by the code, so correcting a name does not change which rules apply. Disabling an item does not change it either, but it stops new rules from using it. If you are unsure whether a value is still needed, check the rules that carry it before you disable it.

## 26. The feedback reason catalogue

The HITL Reasons tab holds the reasons that adjusters choose from when they record an observation.

![Feedback reason catalogue](media/gnotheiaagent-hitl-feedback-reasons.png)

Each entry carries its code, its group, the label and help text the adjuster sees, and its state. The catalogue is ordered by group. There is no count of how often a reason has been chosen.

| Action | Rule |
|---|---|
| Adding a reason | Allowed. Add one when a failure mode keeps appearing under Other |
| Changing a label or help text | Allowed. The statistics are built on the code, not on the wording |
| Changing a code | Not possible. Recorded feedback refers to it |
| Deactivating a reason | Allowed, and reversible. Feedback already recorded against it is unaffected |
| Deleting a reason | Not possible, by design |

> **Guidance.** The catalogue is maintained here rather than in configuration so that it can follow the system as new failure modes appear, without waiting for a release. The application does not tell you how often a reason is chosen, so read the recorded feedback itself from time to time. A reason nobody ever chooses is either badly worded or describes a problem that does not occur, and a flood of Other means a reason is missing.

---

# Part V. Reference

## 27. Screen reference

### 27.1 Claim Records

| Element | Purpose |
|---|---|
| Claim ID, Policy ID, Version | Identity of the row |
| Evaluation date | When the version was assessed |
| Status | Evaluated, or Ready to Evaluate |
| Detail | Opens the version |
| Page size, paging, Refresh | Controls at the foot of the list |

### 27.2 Claim detail

| Section | Contains |
|---|---|
| Claim header | Claim and claim context, trace identifier, the actions Explain, Save As and Evaluate, and the number of explanation requests of the claim as a link to the filtered request list |
| Evaluation context | Version and evaluation, data as of, evaluation date, trace identifier, model, rule set, prompt template |
| AI recommendation | Notice, counts, Summary, Missing information, Recommendations |
| Claim details | Claim ID, claimant, date of loss, date reported, loss event, loss summary, damage description |
| Policy details | Policy ID, product, status at loss, coverage from and to |
| Polycontext version documents | Documents of the version with type, size, filing date and extracted attributes |
| Rules evaluation | Rule identifier, requirement, verdict, reasoning |
| HITL feedback | Recorded observations and the entry of a new one |
| Evaluation history of polycontext version | The runs of this version |
| Polycontext version history | The versions of this claim |

### 27.3 Model inference environment

| Level | Contains |
|---|---|
| First | Model, Deployment, Repeatable, Input, Output, Run |
| Audit detail | Model identity, Deployment, Runtime configuration, Request parameters, Limits and capabilities, Run |

### 27.4 Rules and Data Management

| Tab | Contains |
|---|---|
| Rules Management | The rule catalogue, search, filters, Create new rule |
| Reference Data | Product, Coverage, Insured subject, Risk group, Risk |
| HITL Reasons | The feedback reason catalogue |

### 27.5 Explainability

| Screen | Contains |
|---|---|
| Request list | Identifier, claim, polycontext version and evaluation, raised, requester, current status, resolved. Search and filters. No status changes here |
| Request detail | Request details with the status and the actions available at that step, Requester, Run details, Explanation results |

## 28. Statuses and what they mean

**Claim version**

| Status | Meaning |
|---|---|
| Received | Material has arrived and is queued for processing |
| Extracting | Documents are being converted for evaluation |
| Ready to Evaluate | The version can be assessed |
| Executing claim rules | An evaluation is running |
| Evaluated | An assessment exists |
| Quarantine | The version could not be processed. Report it |

**Evaluation**

| Status | Meaning |
|---|---|
| Completed successfully | The assessment is complete |
| Completed with warnings | The assessment is complete but something was noted. Check the inference environment |
| Failed, client side | The request could not be made. Repeat the evaluation |
| Failed, server side | The model or the service failed. Repeat the evaluation and report it if it recurs |
| Failed, will be retried | The system will try again by itself |

**Rule version**

| Status | Meaning |
|---|---|
| Active | In force, selected by evaluations, editable |
| History | Superseded, retained for reconstruction |
| Deactivated | Withdrawn from use, final, retained for reconstruction |

**Explanation request**

| Status | Meaning |
|---|---|
| Initial | Registered, waiting for an analyst |
| In progress | An analyst has taken it up |
| Completed | Answered, with a result attached |
| Canceled | Closed without an explanation, with a stated reason |

## 29. Feedback reasons, and when to use which

**Documents.** The problem is in what was filed or in what was read from it.

| Code | Use when |
|---|---|
| `DOC_MISSING_NOT_FLAGGED` | A document the claim requires is missing and the evaluation did not say so |
| `DOC_MISSING_FALSE` | The evaluation reported a document missing although it is in the file |
| `DOC_TYPE_WRONG` | A document was classified as the wrong type, for example an invoice treated as a report |
| `DOC_CONTENT_MISREAD` | A value was read from a document incorrectly. Say what it actually says |

**Rules.** The problem is in which rules were applied or how they were evaluated.

| Code | Use when |
|---|---|
| `RULE_WRONG_APPLIED` | A rule was applied that does not belong to this claim context |
| `RULE_RESULT_WRONG` | The rule was the right one but the verdict does not follow from the evidence |
| `RULE_UNRESOLVABLE_SOLVABLE` | A rule was marked unresolved although the file contains what is needed. Say which document |
| `RULE_MISSING` | An obligation that applies to this claim was not evaluated at all |

**Data and context.** The problem is in the data the system worked with.

| Code | Use when |
|---|---|
| `META_MISMATCH` | The claim or policy data contradicts the documents |
| `POLICY_CONTEXT_WRONG` | The wrong policy context was used, for example the wrong coverage period |
| `CONTEXT_OUTSIDE_DATA` | A decisive fact exists but lies outside the data the system receives |

**Output.** The problem is in the recommendation itself.

| Code | Use when |
|---|---|
| `REC_UNSUPPORTED` | The conclusion does not follow from the findings that were produced |
| `REASONING_WRONG_SOURCE` | The reasoning cites a document or passage that does not support it |
| `REC_UNCLEAR` | The recommendation is unclear or cannot be acted on |

**Other.**

| Code | Use when |
|---|---|
| `OTHER` | None of the above fits. A written description is required |

> **Guidance.** If you find yourself choosing Other more than occasionally, tell your administrator. A recurring problem with no reason to name it is exactly what the catalogue is supposed to grow to cover.

## 30. When something goes wrong

| What you see | What it means | What to do |
|---|---|---|
| The evaluation failed | The model or the service did not complete the run | Run the evaluation again. If it fails a second time, report it with the trace identifier |
| The version is in quarantine | The material could not be processed at intake | Report it. The claim needs attention from support, not from you |
| A document will not open | The content could not be retrieved | Report it with the claim and the file name. The document is still listed, so the fact that it exists is not in doubt |
| The assessment carries a reservation | The model altered part of its input | Inspect the rules individually and consider an explanation request, see 8.4 |
| Counts that do not add up to the total | Something is wrong with the run | Report it with the trace identifier |
| Nothing matches your search | The record does not exist, or you do not have access to it | Check the number. If it is correct, ask your administrator about access |
| A button you expect is not there | Your role does not include that capability | Ask your administrator. Nothing is hidden behind a disabled control |

**Whatever you report, include the trace identifier.** You will find it in the evaluation context of the claim and you can copy it. Without it, the run cannot be located in the system log and the question usually cannot be answered.

## 31. Glossary

| Term | Meaning |
|---|---|
| **Claim** | One insurance claim. One claim has one record in the application |
| **Version** | The state of the claim file at one point in time. Created when new documents arrive. Cumulative over earlier versions |
| **Evaluation** | One assessment of one version. A version can have several |
| **Execution number** | The identity of one evaluation run |
| **Verdict** | The outcome of one rule, being passed, failed or unresolvable |
| **Unresolvable** | The file does not settle the rule. A statement about the file, not about the claim |
| **SBVR rule** | A business rule written in a formal but readable form, derived from product conditions or legislation |
| **Gate** | The point in claim handling at which a rule is evaluated |
| **Rule set** | The set of rules applied to one evaluation, recorded with it |
| **Prompt template** | The instruction given to the model, recorded with the evaluation |
| **Inference environment** | The conditions under which an assessment was produced |
| **Trace ID** | The identifier tying an assessment to its entry in the system log |
| **HITL feedback** | A professional observation recorded on an assessment, classified by reason |
| **HITL reason** | The code that classifies an observation |
| **Explanation request** | A registered question about how a model result came about, bound to one evaluation |
| **Claim Assessor** | The claims adjuster role |
| **Explainability Analyst** | The role that answers explanation requests |
| **Administrator** | The role that maintains rules, reference data and the feedback catalogue |

---

*End of document.*
