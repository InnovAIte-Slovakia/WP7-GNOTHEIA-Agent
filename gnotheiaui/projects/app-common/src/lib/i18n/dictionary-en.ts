// tslint:disable:max-line-length

export const dictionary = {
  // ============== CLDR ==============
  dateDisplayFormat: 'D. M. YYYY',
  dateParseFormats: 'D.M.YYYY; DD.MM.YYYY; DD.M.YYYY; D.MM.YYYY; DDMMYYYY; D/M/YYYY',
  dateTimeDisplayFormat: 'D. M. YYYY HH:mm:ss',
  dateTimeParseFormat: 'D. M. YYYY HH:mm:ss',
  timeDisplayFormat: 'HH:mm:ss',
  timeParseFormat: 'HH:mm:ss',

  applicationTitle: 'GNOTHEIA AGENT',
  langSK: 'Slovenčina',
  langCS: 'Čeština',
  langEN: 'English',
  envLoadErrorMsg503: 'Error loading the application (the server is unavailable)',
  envLoadErrorMsg: 'Error loading the application',
  tryAgain: 'Try again',
  goToLogin: 'Log in',
  login: 'Login',
  loginErrorMsg: 'An error occurred while logging in',
  logoutMsg: 'You have been logged out.',
  newVersionMsg: 'New application version is availible.',
  version: 'Version',
  statusSystem: 'Status system',
  support: 'Support',
  documentation: 'Documentation',
  notFoundMsg: 'Page not found.',
  homeLink: 'Home',
  resetFilter: 'Reset filter',
  msgActionSuccess: 'The operation was successful',
  submitEdit: 'Save',
  resetEditation: 'Reset',
  showDetail: 'Show detail',
  editation: 'Editation',
  cancelEditation: 'Cancel',
  msgConfirmDelete: 'Are you sure you want to delete?',
  msgConfirmDirty: 'Do you wish to continue without saving your changes?',
  msgDataHaveBeenDeleted: 'The record has been deleted.',
  msgDataHaveBeenSaved: 'The data has been saved',
  msgNoItemsFound: 'No items found.',
  search: 'Search',
  clear: 'Clear',
  queuesList: 'Queues list',
  policyAdministration: 'Policy administration',
  claimAdministration: 'Claim administration',
  other: 'Other',
  cancelEdit: 'Cancel edit', // Zrušit změny
  otherAdministration: 'Other administration', // Ostatné
  queueName: 'Queue name', // Názov fronty
  documentCount: 'Number of documents', // Počet dokumentov
  hitl: 'HITL', // HITL
  aggregatedViewOfHITL: 'Aggregated view of HITL', // Agregovaný pohľad na HITL
  codetableAdministration: 'Codetable administration', // Správa číselníkov
  rulesEngineAdministration: 'Rule administration', // Správa pravidiel
  documentCategory: 'Document category', // Kategória dokumentu
  documentType: 'Document type', // Typ dokumentu
  deliveryType: 'Delivery type', // Spôsob doručenia
  admin: 'Admin', // Admin
  releaseCache: 'Release cache', // Release cache
  releaseCacheError: 'An error occurred on release cache', // Nastala chyba pri release cache
  releaseCacheSuccessful: 'Release cache successful', // Release cache OK
  fwRegistry: 'FW registry', // FW registry
  batchStatus: 'Batch status', // Batch status
  schedulerThreads: 'Thread dump', // Thread dump
  clusterState: 'Cluster state', // Cluster state
  codeOrName: 'Code or name', // Kód alebo názov
  code: 'Code', // Kód
  name: 'Name', // Názov
  type: 'Type', // Typ
  value: 'Value', // Hodnota
  category: 'Category', // Kategória
  fileName: 'File name', // Názov súboru
  status: 'Status', // Stav
  assignedTo: 'Assigned to', // Priradené na
  dateofReceipt: 'Date of receipt', // Dátum prijatia
  documentAge: 'Document age', // Vek dokumentu
  degreeOfCertainty: 'Degree of certainty', // Miera istoty
  reworkCount: 'Rework count', // Počet prepracovaní
  action: 'Action', // Akcia
  detail: 'Detail', // Detail
  bulkCancel: 'Cancel en masse', // Hromadne zrušiť
  bulkMove: 'Move in bulk', // Hromadne presunúť
  administrationModule: 'Administration module', // Administračný modul
  quarantineAdministration: 'Quarantine message', // Správa karantény
  repeatProcessing: 'Repeat processing', // Opakovať spracovanie
  downloadFile: 'Download the file', // Stiahnuť súbor
  refresh: 'Refresh', // Obnoviť
  kpiDashboard: 'KPI Dashboard', // KPI Dashboard
  managementDashboard: 'Managerial dashboard', // Manažérsky dashboard
  systemOverview: 'System overview', // Prehľad Systému
  processed: 'Processed', // Spracované
  averageProcessingTime: 'Average processing time', // Priemerný čas spracovania
  degreeOfAutomation: 'Rate of automation (STP)', // Miera automatizácie (STP rate)
  qualityAnalysis: 'Quality analysis', // Analýza Kvality
  automaticClassificationAccuracy: 'Accuracy of automatic queue classification', // Presnosť automatickej klasifikácie
  manualInterventionRate: 'Rate of manual interventions (HITL)', // Miera manuálnych zásahov (HITL rate)
  mostCommonReasonsForManualIntervention: 'The most common reasons for manual intervention', // Najčastejšie dôvody pre manuálny zásah
  reworkReport: 'Rework report', // Report prepracovaní
  ruleImpactReport: 'Report Impact Report', // Report Vplyvu Pravidiel
  errorRateAnalysisByAttribute: 'Attribute error analysis', // Analýza chybovosti podľa atribútu
  ruleScope: 'Rule scope', // Rozsah platnosti
  validOn: 'Valid on', // Platné dňa
  validFrom: 'Valid from', // Platné od
  definition: 'Definition', // Definícia
  definitionTranslation: 'Definition translation', // Preklad definície
  confirmWfAction: (actionName) => `Do you really want to perform the '${actionName}' action ?`, // (actionName)=>`Chcete naozaj vykonať akciu '${actionName}' ?`
  workflow: 'Workflow', // Workflow
  validateRule: 'Test the rule', // Testovať pravidlo
  queueAdministration: 'Queue administration', // Správa front
  hitlAdministration: 'Aggregated view of HITL', // Agregovaný pohľad na HITL
  originalDocumentPreview: 'Preview of the original document', // Náhľad Originálneho Dokumentu
  extractedDataForm: 'Extracted data form', // Formulár s Extrahovanými Dátami
  decisionExplanation: 'Decision explanation', // Odôvodnenie Rozhodnutia
  attributeTransparency: 'Data transparency', // Transparentnosť Dát
  auditTrail: 'Audit trail', // Auditná Stopa
  appliedRule: 'Applied rule', // Aplikované pravidlo
  evidenceInText: 'Evidence in the text of the document', // Dôkaz v texte dokumentu
  analysisResult: 'Analysis result', // Výsledok analýzy
  attributeInDetails: 'Attribute in details', // Atribút v detaily
  description: 'Description', // Popis
  auditTrailRecord: 'Record in the audit trail', // Záznam v auditnej stope
  processingTimestamp: 'Processing time stamp', // Časová pečiatka spracovania
  llmModelIdentifier: 'LLM Model Identifier', // Identifikátor LLM modelu
  appliedRulesRecords: 'Applied Rules Records', // Záznamy o aplikovaných pravidlách
  manualInterventionRecords: 'Manual intervention records', // Záznamy o manuálnych zásahoch
  extractionCertaintyLevel: 'Extraction certainty level', // Miera istoty extrakcie
  extractionSource: 'Source of extraction', // Zdroj extrakcie
  request: 'request', // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4.1-flash
  requestManualIntervention: 'Request manual intervention', // Požiadať o manuálny zásah
  requests: 'requests', // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4.1-flash
  subject: 'Subject', // Predmet
  from: 'From', // Od
  to: 'To', // Do
  today: 'Today', // Dnes
  map: 'Map', // Mapa
  note: 'Note', // Poznámka
  documentPackage: 'Document package', // Balík dokumentov
  processingAttributes: 'Processing attributes', // Atribúty spracovania
  stpFlag: 'STP flag', // Príznak STP
  manualReviewFlag: 'Manual review', // Manuálna kontrola
  sensitivityFlag: 'Sensitivity flag', // Príznak citlivosti
  sourceChannel: 'Source channel', // Zdrojový kanál
  hitlReason: 'HITL reason', // Dôvod HITL
  dmsReadinessFailReason: 'DMS Readiness Failure Reason', // Dôvod zlyhania pripravenosti DMS
  reason: 'Reason', // Dôvod
  kpi: 'KPI', // KPI
  ingestionDate: 'Ingestion date', // Dátum príjmu
  hitlDuration: 'HITL Duration', // Trvanie HITL
  totalDuration: 'Total duration', // Celkové trvanie
  businessAttributes: 'Business attributes', // Biznis atribúty
  businessMultiAttributes: 'Business attributes multi', // Biznis atribúty multi
  businessIntentDetected: 'Business Intent (System)', // Biznis zámer (systém)
  policyNumber: 'Policy number', // Číslo poistnej zmluvy
  claimNumber: 'Claim number', // Číslo poistnej udalosti
  policyProposalNumber: 'Policy proposal number', // Číslo návrhu zmluvy
  receivedDate: 'Received date', // Dátum prijatia
  insuranceReceivedDate: 'Insurance received date', // Dátum prijatia poisťovňou
  crmSenderPhone: 'Sender phone', // Telefón odosielateľa
  crmSenderName: 'Sender name', // Meno odosielateľa
  crmSenderEmail: 'Sender email', // E-mail odosielateľa
  crmSenderPostalAddress: 'Sender address', // Adresa odosielateľa
  licensePlate: 'License plate', // Evidčné číslo vozidla
  vinNumber: 'VIN number', // VIN číslo
  iban: 'Sender IBAN', // IBAN odosielateľa
  proposedProcessing: 'Proposed processing method', // Navrhovaný spôsob spracovania
  propertyRegistryNumber: 'Property registry number', // Súpisné číslo nehnuteľnosti
  file: 'File', // Súbor
  files: 'Files', // Súbory
  contentType: 'Content type', // Typ obsahu
  fileSize: 'File size', // Veľkosť súboru
  createdDate: 'Created date', // Dátum vytvorenia
  original: 'Original', // Originál
  primary: 'Primary', // Primárny
  noPreviewAvailableForThisFileType: 'No preview is available for this file type', // Pre tento typ súboru nie je k dispozícii žiadny náhľad
  duration: 'Duration', // Trvanie
  execution: 'Execution', // Vykonávanie
  queueCategory: 'Queue category', // Kategória fronty
  executionType: 'Execution type', // Typ vykonania
  documentPreview: 'Document preview', // Náhľad dokumentu
  downloadDocument: 'Download document', // Stiahnuť dokument
  llmExecution: 'LLM Evaluation', // LLM Evaluácia
  showLlmPrompt: 'View LLM prompt', // Zobraziť LLM prompt
  showLlmResponse: 'View LLM output', // Zobraziť LLM výstup
  showLlmError: 'Show LLM error', // Zobraziť LLM chybu
  showError: 'Show Error', // Zobraziť chybu
  llmPrompt: 'LLM prompt', // LLM Prompt
  llmResponse: 'LLM output', // LLM výstup
  llmError: 'LLM error', // LLM chyba
  specificAttributes: 'Specific attributes', // Špecifické atribúty
  photoExifShotDatetime: 'The date and time of taking a photo', // Dátum a čas zhotovenia fotografie
  photoExifGeolocation: 'GPS coordinates from the photo', // GPS súradnice z fotografie
  showMap: 'Show map', // Zobraziť mapu
  queue: 'Queue', // Fronta
  relatedDocumentLinkType: 'Related document link type', // Typ odkazu na súvisiaci dokument
  revisionInfo: 'Revision information', // Informácie o revízii
  revisionId: 'Revision ID', // Revision ID
  transactionId: 'Transaction ID', // Transaction ID
  createdBy: 'Created by', // Vytvorené používateľom
  lastModifiedDate: 'Last edited date', // Dátum poslednej úpravy
  lastModifiedBy: 'Last edited by', // Naposledy upravené používateľom
  valid: 'Valid', // Platné
  add: 'Add', // Pridať
  remove: 'Remove', // Zmazať
  emptyList: 'The list is empty', // Zoznam je prázdny
  administratorAdministration: 'Administrator queue', // Administrátorská fronta
  showAdditionalAttributes: 'Show additional attributes', // Zobraziť ďalšie atribúty
  relatedDocument: 'Related document', // Súvisiaci dokument
  filesCount: 'Files count', // Počet súborov
  downloadDocumentMetadata: 'Download document with metadata', // Stiahnuť dokument s metadátami
  validation_invalidListEditor: 'Invalid list of values', // Neplatný zoznam hodôt
  ruleApplied: 'Applied rule', // Aplikované pravidlo
  sourceDocument: 'Source document', // Zdrojový dokument
  explanation: 'Explanation', // Odôvodnenie
  id: 'ID', // ID
  text: 'Text', // Text
  rules: 'Rules', // Pravidlá
  evidenceText: 'Evidence text', // Text dôkazu
  reasoningSummary: 'LLM summary',
  llmSummary: 'LLM summary',
  appliedRulesLog: 'Applied rules log',
  llmExplanation: 'LLM explanation',
  documentReference: 'Document reference',
  summary: 'Summary',
  linkedDocumentSummary: 'Linked document summary',
  globalSearch: 'Search by Claim ID / Policy ID / Polycontext ID',
  globalSearchError: 'An error occurred (click for details)',
  globalSearchMoreItemFound: 'More records found! Continue searching.',
  globalSearchNoItems: 'No items found',
  globalSearchProgress: 'Searching in progress',
  explanationLlm: 'LLM explanation',
  system: 'System',
  global: 'Global',
  documentVerification: 'Document Verification',
  count: 'Count',
  new: 'New',
  valueWasDeterminedBySchemaDefaultOrByAnotherQueue: 'Value was determined by schema default or by another queue',
  reportDetail: 'Report detail',
  reports: 'Reports',
  report: 'Report',
  parameters: 'Parameters',
  filterCrtdByMe: 'Me',
  filterCrtdByOtherUser: 'Other user',
  warning: 'Warning',
  created: 'Created',
  started: 'Started',
  finished: 'Finished',
  processingDuration: 'Processing time',
  downloadReportError: 'Download report error',
  dateIsGreaterThanTheCurrentDate: 'Date is greater than the current date',
  download: 'Download',
  createReport: 'Create report',
  clearFilter: 'Clear filter',
  cancel: 'Cancel',
  create: 'Create',
  delete: 'Delete',
  filter: 'Filter',
  state: 'Status',
  response: 'Response',
  refreshInterval: 'Refresh interval',
  seconds5: '5 seconds',
  seconds10: '10 seconds',
  seconds30: '30 seconds',
  batchId: 'Batch id',
  size: 'Size',
  pageSize: 'Page size',
  done: 'Done',
  queued: 'Queued',
  progress: 'Progress',
  estimatedTime: 'Estimated time',
  numberOfThreads: 'Number of threads',
  maxWeight: 'Max weight',
  overview: 'Overview', // Prehľad
  analytics: 'Analytics', // Analytika
  inDepthErrorAnalysis: 'In depth error analysis', // Hĺbková analýza chybovosti
  excelExportsForManagement: 'Excel Exports for management', // Excel exporty pre manažment
  resistantAiIsNotConfigured: 'Resistant AI is not configured', // Resistant AI nie je nakonfigurovaná
  received: 'Received',
  extractingMarkdown: 'Extracting Markdown',
  markdownExtracted: 'Markdown Extracted',
  executingSystemRules: 'Executing System Rules',
  executingGlobalRules: 'Executing Global Rules',
  executingQueueRules: 'Executing Queue Rules',
  stp: 'STP',
  quarantine: 'Quarantine',
  canceled: 'Canceled',
  last7Days: 'Last 7 days', // Posledných 7 dní
  last30Days: 'Last 30 days', // Posledných 30 dní
  thisMonth: 'This month', // Tento mesiac
  lastMonth: 'Previous month', // Predchádzajúci mesiac
  last90Days: 'Last 90 days', // Posledných 90 dní
  inProcess: 'In process',
  manualChangeLog: 'Manual change log',
  attribute: 'Attribute',
  date: 'Date',
  user: 'User',
  total: 'Total',
  selectUser: 'Select user',
  firstName: 'First name',
  lastName: 'Last name',
  enterUserPlaceholder: 'Enter user name / code',
  canceledFlag: 'Canceled',
  canceledReason: 'Canceled reason',
  cancelReason: 'Cancel reason', // Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model deepseek-v4.1-flash
  reworkCounts: 'Rework counts',
  count_rework_count: 'Rework count',
  avg_rework_count: 'Rework count average',
  sum_rework_count: 'Rework count sum',
  percentSign: '%',
  crmReceiverMails: 'Receiver E-mails',
  processedDocumentsCount: 'Processed documents count',
  omnichannel: 'Omnichannel',
  queueOverview: 'Queue overview',
  queueItems: 'Queue items',
  totalAcrossQueues: 'total across queues',
  automaticallyProcessed: 'automatically processed',
  requiredIntervention: 'required intervention',
  averageStpDuration: 'Average STP duration',
  averagePerItem: 'Average per item',
  stpAveragePerItem: 'STP verage per item',
  stpRate: 'STP rate',
  totalTime: 'Total time',
  average: 'Average',
  stpStatistics: 'STP Statistics',
  averageTimeDocumentExtraction: 'Average time - document extraction',
  averageTimeRuleExecution: 'Average time - rule execution',
  averageTimeDocumentProcessing: 'Average time - document processing',
  seconds: 'seconds',
  milliseconds: 'milliseconds',
  quarantineReason: 'Quarantine reason',
  // GNOTHEIA
  claimRecords: 'Claim records',
  claimId: 'Claim ID',
  evaluationDate: 'Evaluation date',
  policyId: 'Policy ID',
  rulesAndDataManagement: 'Rules & Data Management',
  searchInRuleText: 'Search in rule text',
  productCode: 'Product code',
  coverage: 'Coverage',
  insuredSubject: 'Insured subject',
  rulesAndDataManagementSubTitle: 'Search, filter, and manage business rules across all products.',
  rulesCatalog: 'Rules catalog',
  createNewRule: 'Create new rule',
  ruleContent: 'Rule content',
  createRule: 'Create rule',
  categorization: 'Categorization',
  coverageType: 'Coverage type',
  insuredSubjects: 'Insured subjects',
  risk: 'Risk',
  sourceAndContext: 'Source & context',
  ruleText: 'Rule text',
  ruleSource: 'Rule source',
  ruleCategory: 'Rule category',
  riskGroup: 'Risk group',
  validTo: 'Valid to',
  businessId: 'Business Id',
  gate: 'Gate',
  order: 'Order',
  rulesManagement: 'Rules management',
  referenceData: 'Reference data',
  polyContext: 'Polycontext',
  rulesCatalogAutosaveNotice: 'GNOTHEIA automatically saving polycontext. The current version is also backed up.',
  showMore: 'Show more',
  itemName: 'Item name',
  searchCatalogs: 'Search catalogs...',
  searchItems: 'Search Items...',
  addNewItem: 'Add new item',
  sbvrRule: 'SBVR rule',
  dataAsOf: 'Data as of',
  polycontextDates: 'Polycontext dates',
  emailTo: 'Email to',
  evaluate: 'Evaluate',
  aiRecommendation: 'AI recommendation',
  rulesPassed: 'Rules passed',
  allClear: 'All Clear',
  totalRules: 'Total rules',
  passed: 'Passed',
  failed: 'Failed',
  unresolvable: 'Unresolvable',
  missingInformation: 'Missing information',
  recommendations: 'Recommendations',
  polycontextHistory: 'Polycontext version history',
  quickDetail: 'Quick detail',
  view: 'View',
  doc: 'Doc.',
  comments: 'Comments',
  changes: 'Changes',
  claimDetails: 'Claim details',
  claimant: 'Claimant',
  dateOfLoss: 'Date of loss',
  dateReported: 'Date reported',
  lossEvent: 'Loss event',
  lossSummary: 'Loss summary',
  damagedDescription: 'Damaged description',
  policyDetails: 'Policy details',
  product: 'Product',
  statusAtLoss: 'Status at loss',
  coverageFrom: 'Coverage from',
  coverageTo: 'Coverage to',
  polycontextDocuments: 'Polycontext version documents',
  filed: 'Filed',
  entered: 'Entered',
  rulesEvaluation: 'Rules evaluation',
  reasoning: 'Reasoning',
  hitlFeedback: 'HITL feedback',
  addComment: 'Add comment',
  typeCommentHere: 'Type your comment here',
  send: 'Send',
  addHitlComment: 'Add HITL comment',
  aiDisclaimer: 'This is a recommendation, not a decision. The claim is decided by the claims handler and recorded in the claims system.',
  allReasons: 'All reasons',
  applyReasons: 'Apply reasons',
  classifyReason: 'Classify reason',
  close: 'Close',
  commentNotes: 'Comment notes',
  commentPlaceholder: 'Type your observations, discrepancies, or notes here...',
  copied: 'Copied',
  copy: 'Copy',
  contextWindowTokens: 'Context window & tokens',
  deployment: 'Deployment',
  deploymentRegion: 'Deployment region',
  documents: 'Documents',
  engineVersion: 'Engine & version',
  environmentId: 'Environment ID',
  evaluation: 'Evaluation',
  evaluationContext: 'Evaluation context',
  evaluationHistoryOfVersion: 'Evaluation history of polycontext version',
  evaluationReport: 'Evaluation report', // Správa o hodnotení / Zpráva o hodnocení — Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
  explain: 'Explain',
  explainToastCreated: 'Explain request created',
  filterByReason: 'Filter by reason:',
  inferenceLatency: 'Inference latency',
  // HITL comment min-chars warning (prototype reason-min-char-warning) — Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/qwen3.8-flash-next
  minCharsWarning: (n) => `Please describe the issue in at least 20 characters (current: ${n}/20)`,
  model: 'Model',
  modelArchitecture: 'Model architecture',
  // Model inference environment dialog keys (prototype #modelEnvModal) — Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4-flash
  modelEnvComplete: 'Complete',
  modelEnvCompletedIn: (s) => `Completed in ${s}`,
  modelEnvCopiedJson: 'Copied as JSON!',
  modelEnvCopyJson: 'Copy as JSON',
  modelEnvCopyJsonTitle: 'Copy full audit JSON payload to clipboard',
  modelEnvDisabled: 'disabled',
  modelEnvEnabled: 'enabled',
  modelEnvExecution: 'execution',
  modelEnvFailed: 'Failed',
  modelEnvGrpIdentity: 'Model identity',
  modelEnvGrpLimits: 'Limits and capabilities',
  modelEnvGrpRequestParams: 'Request parameters — sent by the application',
  modelEnvGrpRuntime: 'vLLM runtime',
  modelEnvHintBackendTemp: (t) => `Backend default temperature is <b>${t}</b>; the value sent by the application takes precedence.`,
  modelEnvHintMaxTokens: (limit) => `Requested <b>max tokens exceeds the model's output limit</b> of ${limit} — see the solution design.`,
  modelEnvHintVision: '<b>Vision is supported but not used</b> — documents are submitted to the model as markdown extracts, so photographic evidence is not seen by the model.',
  modelEnvInfoUnavailable: 'Model information is not available for this evaluation.',
  modelEnvInput: 'Input',
  modelEnvInputOverLabel: 'Limit exceeded',
  modelEnvInputOverSmall: 'The polycontext did not fit into the model\'s context window and was truncated.',
  modelEnvInputSmall: 'The whole polycontext fitted into the model\'s context window.',
  modelEnvNotRepeatableRest: '— re-running this evaluation may produce a different result',
  modelEnvNotSent: 'not sent',
  modelEnvNotSupported: 'not supported',
  modelEnvNoValidationDiff: 'None — input sections were returned unchanged',
  modelEnvOnPrem: 'On-premise (vLLM)',
  modelEnvOutput: 'Output',
  modelEnvOutputCutSmall: (reason) => `Finish reason: ${reason} — the answer may be incomplete.`,
  modelEnvOutputSmall: (limit) => `Well below the ${limit} token limit; the answer was not cut off.`,
  modelEnvPairApiBase: 'API base',
  modelEnvPairBlocked: 'Blocked',
  modelEnvPairChunkedPrefill: 'Chunked prefill',
  modelEnvPairCompletionTokens: 'Completion tokens',
  modelEnvPairDtype: 'dtype',
  modelEnvPairDuration: 'Duration',
  modelEnvPairEvalStatus: 'Evaluation status',
  modelEnvPairFunctionCalling: 'Function calling',
  modelEnvPairGpuMem: 'GPU memory utilization',
  modelEnvPairKvCacheDtype: 'KV cache dtype',
  modelEnvPairMaxBatchedTokens: 'Max batched tokens',
  modelEnvPairMaxInputTokens: 'Max input tokens',
  modelEnvPairMaxModelLen: 'Max model length',
  modelEnvPairMaxOutputTokens: 'Max output tokens',
  modelEnvPairMaxSeqs: 'Max concurrent sequences',
  modelEnvPairMaxTokens: 'Max tokens',
  modelEnvPairModelId: 'Model ID',
  modelEnvPairModelName: 'Model name',
  modelEnvPairModelString: 'Model string',
  modelEnvPairModelSynced: 'Model info synced',
  modelEnvPairPrefixCaching: 'Prefix caching',
  modelEnvPairPromptTokens: 'Prompt tokens',
  modelEnvPairProvider: 'Provider',
  modelEnvPairQuantMethod: 'Quantization method',
  modelEnvPairReasoning: 'Reasoning',
  modelEnvPairRetries: 'Retries',
  modelEnvPairSeed: 'Seed',
  modelEnvPairSnapshotTaken: 'Snapshot taken',
  modelEnvPairStopSequences: 'Stop sequences',
  modelEnvPairTensorParallel: 'Tensor parallel size',
  modelEnvPairTimeout: 'Timeout',
  modelEnvPairToolChoice: 'Tool choice',
  modelEnvPairTopP: 'Top P',
  modelEnvPairTotalTokens: 'Total tokens',
  modelEnvPairValidationDiff: 'Validation differences',
  modelEnvPairVision: 'Vision',
  modelEnvRepeatable: 'Repeatable',
  modelEnvRepeatableOkSmall: 'Sampling temperature is 0; re-running this evaluation produces the same result.',
  modelEnvRepeatableSmall: (t) => `Sampling temperature is ${t} and no fixed seed was used.`,
  modelEnvRun: 'Run',
  modelEnvRunFailedSmall: (status) => `Evaluation ended with status: ${status}.`,
  modelEnvRunSmall: (retries) => retries ? `${retries} retries. Response passed the immutability check.` : 'No retries. Response passed the immutability check.',
  modelEnvShowLess: 'Show less (hide audit detail)',
  modelEnvShowMore: 'Show more (audit detail)',
  modelEnvSubtitle: 'Runtime inference parameters and deployment specifications.',
  modelEnvSupported: 'supported',
  modelEnvTitle: 'Model inference environment',
  modelEnvTokensCount: (n) => `${n} tokens`,
  modelEnvTokensUsed: (used, total) => `${used} of ${total} tokens used`,
  noCommentsMatching: 'No comments found matching this reason filter.',
  noReasonsSelected: 'No reasons selected yet. Click button above.',
  of3ReasonsSelected: 'of 3 reasons selected',
  of3ReasonsSelectedMinMax: 'of 3 reasons selected (min 1, max 3)',
  promptTemplate: 'Prompt template',
  promptTemplateId: 'Prompt template ID',
  reasonPickerSubtitle: 'Select 1 to 3 reasons indicating what is wrong with the AI evaluation.',
  reasonPickerTitle: 'Select feedback reasons',
  reasonsRequiredBadge: '1 to 3 required',
  ruleUnitMany: 'rules',
  ruleUnitOne: 'rule',
  rulesAffected: 'rules affected',
  safetyGuardrails: 'Safety & guardrails',
  saveAs: 'Save as',
  selectReasons: 'Select reasons',
  sendAndEvaluate: 'Send and evaluate',
  temperature: 'Temperature',
  topPFrequencyPenalty: 'Top P / frequency penalty',
  traceId: 'Trace ID',
  viewInExplainability: 'View in Explainability',
  // Generated/modified by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/deepseek-v4.1-flash — explainability header chip
  viewExplainRequest: 'View Explainability Request',
  when: 'When',
  versionEvaluation: 'Version / Evaluation',
  submitRequest: 'Submit request',
  pleaseSpecifyYourRequest: 'Please specify your request',
  explainYourRequestComment: 'Explain your request comment',
  explainYourRequestCommentPlaceholder: 'e.g. Please clarify why rule #49 was marked as unresolvable when document DOC-264384944-003 contains pipeline inspection records...',
  hitlReasons: 'HITL Reasons',
  hitlFeedbackReasons: 'HITL Feedback Reasons',
  hitlFeedbackReasonsSubTitle: 'Manage Feedback Reason Codes',
  searchInReasons: 'Search in reasons',
  searchInReasonsPlaceholder: 'Search by code, name, or description...',
  reasonTaxonomyCatalog: 'Reason Taxonomy Catalog',
  createNewReason: 'Create new reason',
  group: 'Group',
  explainability: 'Explainability',
  explainabilitySubTitle: 'Explanation requests generated for polycontext evaluations.',
  searchText: 'Search text',
  explanationRequests: 'Explanation requests',
  dateFrom: 'Date from',
  dateTo: 'Date to',
  explId: 'Expl. ID',
  requested: 'Requested',
  referenceDataSubTitle: 'Audit, edit and manage conditional logic across all divisions.',
  administrationMenu: 'Administration menu',
  // Generated by AI Kilo Code 7.5.6-gratex-018, used model gti-litellm/qwen3.8-flash-next — explainability detail per prototype explainability-detail.html
  requestDetails: 'Request details',
  requestDetailsSubTitle: 'Explanation request analysis, requester intent, and evidence results.',
  requester: 'Requester',
  polycontextId: 'Polycontext ID',
  explanationResults: 'Explanation results',
  explanationComment: 'Explanation comment',
  explanationCommentPlaceholder: 'Enter explanation commentary, findings, or conclusion for this request...',
  explanationAnalyst: 'Explanation analyst',
  notYetSubmitted: 'Not yet submitted',
  saveComment: 'Save comment',
  attachExplainabilityDocument: 'Attach explainability document',
  attachedDocumentList: 'Attached document list',
  clickOrDragToAttach: 'Click or drag file to attach',
  attachFormatsHint: 'PDF, DOCX, MD, JSON (Max 25MB)',
  filesReadyForUpload: 'Files ready for upload',
  noStagedFiles: 'No files staged yet',
  uploadFiles: 'Upload files',
  uploaded: 'Uploaded',
  noAttachments: 'No documents attached yet',
  msgDocumentsUploaded: 'Documents uploaded',
  // Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model deepseek-v4.1-flash — complete action preconditions
  msgCompleteRequiresAttachment: 'Before you complete the explanation, attach at least one file.',
  msgCompleteRequiresResult: 'Before you complete the explanation, save the result comment.',
  msgCompleteRequiresResultAndAttachment: 'Before you complete the explanation, save the result comment and attach at least one file.',
  msgCompleteUnsavedResult: 'The result comment has unsaved changes. Save it before you complete the explanation.',
  viewInPolycontext: 'Go to Polycontext',
  deactivateReason: 'Deactivate reason',
  msgConfirmDeactivate: 'Are you sure you want to deactivate?',
  // Generated/modified by AI Kilo Code 7.8.18-gratex-027, used model gti-litellm/deepseek-v4.1-flash
  activateReason: 'Activate reason',
  msgConfirmActivate: 'Are you sure you want to activate?',
  polyContextVersion: 'Polycontext version',
  polyContextEval: 'Polycontext evaluation',
  footerNote: '© Powered by Gratex International',
  coverages: 'Coverages',
  products: 'Products',
  subjects: 'Subjects',
  evaluations: 'Evaluations',
  creationDate: 'Creation date',
  chooseStartExplanationToBeginRecordingTheResult: 'Choose Start explanation to begin recording the result.',
  disabled: 'Disabled',
};
