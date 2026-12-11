export const reductoPublicContent = {
  navItems: [
    { label: 'Platform', href: '#workflow' },
    { label: 'API', href: '#integrations' },
    { label: 'Industries', href: '#docs' },
    { label: 'Pricing', href: '#pricing' },
  ],
  phases: [
    { index: '01', label: 'Parse', summary: 'Read layout, text, tables, and structure like a human reviewer.' },
    { index: '02', label: 'Split', summary: 'Separate long packets into clean, individually useful documents.' },
    { index: '03', label: 'Extract', summary: 'Return schema-level fields with evidence, confidence, and precision.' },
    { index: '04', label: 'Edit', summary: 'Fill blanks, tables, and checkboxes without brittle templates.' },
    { index: '05', label: 'Classify', summary: 'Route every file by type, intent, and downstream workflow.' },
  ],
  useCases: [
    { id: 'finance', title: 'Finance', audience: 'Analysts', priority: 'High', status: 'Defined', slug: 'parse', details: 'Parse investor decks, spreadsheets, dense pitch books, and SEC filings with table-aware precision.', gap: 'Complex tables and chart context need layout-preserving extraction.' },
    { id: 'healthcare', title: 'Healthcare', audience: 'Clinical AI', priority: 'High', status: 'Defined', slug: 'extract', details: 'Extract patient forms, provider packets, and onboarding documents into reliable structured data.', gap: 'Handwriting, scanned pages, and mixed form layouts create edge cases.' },
    { id: 'insurance', title: 'Insurance', audience: 'Claims', priority: 'Medium', status: 'Defined', slug: 'split', details: 'Split long submissions into policies, claims, attachments, and evidence packets before automation.', gap: 'Multi-document PDFs need clean boundaries before downstream review.' },
    { id: 'legal', title: 'Legal', audience: 'Legal AI', priority: 'Medium', status: 'In Progress', slug: 'classify', details: 'Classify filings, contracts, exhibits, and case materials while preserving source context.', gap: 'Dense language and appendix-heavy packets need type-aware routing.' },
    { id: 'operations', title: 'Operations', audience: 'Back office', priority: 'Low', status: 'Draft', slug: 'edit', details: 'Fill detected blanks, tables, and checkboxes across scanned PDFs and digital forms.', gap: 'Templates break when form layout changes; dynamic edit detection closes the gap.' },
  ],
  gapRows: [
    { area: 'Pages processed', status: '3B+', details: 'Production-scale document volume' },
    { area: 'Input types', status: 'Unified', details: 'PDFs, images, spreadsheets, slides' },
    { area: 'OCR loop', status: 'Agentic', details: 'Vision models review and correct outputs' },
    { area: 'Schema output', status: 'Precise', details: 'Fields land where the API expects them' },
    { area: 'Industries', status: 'Trusted', details: 'Finance, healthcare, insurance, legal' },
  ],
  landingSections: [
    { id: 'integrations', title: 'API', summary: 'A toolbox of flexible document APIs for parsing, splitting, extracting, editing, and classifying the messy files that power AI products.', ctaLabel: 'Open API surface', ctaHref: '#schema', items: [{ label: 'Parse', detail: 'Capture layout, text, structure, and meaning from difficult documents with human-like reading quality.' }, { label: 'Split', detail: 'Turn multi-document files and long forms into clean units before they enter your pipeline.' }, { label: 'Extract', detail: 'Return structured fields from invoices, onboarding forms, disclosures, and dense operational packets.' }] },
    { id: 'docs', title: 'Industries', summary: 'Built for teams where document accuracy matters: finance, healthcare, insurance, legal, and other document-heavy operations.', ctaLabel: 'Review industries', ctaHref: '#use-cases', items: [{ label: 'Finance', detail: 'Investor materials, filings, tables, and spreadsheet-heavy review flows.' }, { label: 'Healthcare', detail: 'Provider forms, packets, scanned records, and clinical intake workflows.' }, { label: 'Legal', detail: 'Contracts, filings, exhibits, appendices, and source-backed review systems.' }] },
    { id: 'pricing', title: 'Scale', summary: 'Start with a few difficult files, then move the same document intelligence into production pipelines without reworking the interface.', ctaLabel: 'Contact sales', ctaHref: 'https://reducto.ai/contact', items: [{ label: 'Studio', detail: 'Try real documents and inspect parse, split, and extraction results before wiring the API.' }, { label: 'API', detail: 'Ship document understanding into AI products with predictable structured outputs.' }, { label: 'Enterprise', detail: 'Scale across high-volume document operations with security and reliability expectations intact.' }] },
  ],
  payloadCollectionPreviews: [
    { slug: 'parse', label: 'Parse', endpoint: '/api/parse', ownership: 'Document AI pipeline', workflow: 'Upload -> Layout parse -> Agentic OCR review', fields: [{ name: 'documentUrl', type: 'text', required: true, note: 'Signed upload or remote file URL.' }, { name: 'fileType', type: 'select', required: true, note: 'PDF, image, spreadsheet, slide deck, or mixed packet.' }, { name: 'preserveLayout', type: 'checkbox', required: true, note: 'Keep regions, tables, figures, and reading order connected.' }], relationships: ['regions', 'tables', 'figures'] },
    { slug: 'split', label: 'Split', endpoint: '/api/split', ownership: 'Packet routing', workflow: 'Upload -> Boundary detection -> Document units', fields: [{ name: 'documentUrl', type: 'text', required: true, note: 'Signed upload or remote file URL.' }, { name: 'splitMode', type: 'select', required: true, note: 'Detect claims, forms, attachments, exhibits, or custom packet types.' }, { name: 'returnPageRanges', type: 'checkbox', required: true, note: 'Return source page ranges for every detected unit.' }], relationships: ['packets', 'attachments', 'routes'] },
    { slug: 'extract', label: 'Extract', endpoint: '/api/extract', ownership: 'Structured data API', workflow: 'Schema -> Extraction -> Evidence-backed fields', fields: [{ name: 'documentUrl', type: 'text', required: true, note: 'Signed upload or remote file URL.' }, { name: 'schema', type: 'group', required: true, note: 'Field names, types, and validation expectations.' }, { name: 'includeEvidence', type: 'checkbox', required: true, note: 'Attach page, region, and text evidence to each field.' }], relationships: ['schema-fields', 'evidence', 'confidence'] },
    { slug: 'edit', label: 'Edit', endpoint: '/api/edit', ownership: 'Document completion', workflow: 'Detect fillables -> Apply values -> Return completed file', fields: [{ name: 'documentUrl', type: 'text', required: true, note: 'Signed upload or remote file URL.' }, { name: 'values', type: 'array', required: true, note: 'Supplied values mapped to blanks, tables, and checkboxes.' }, { name: 'detectFields', type: 'checkbox', required: true, note: 'Find fillable areas without predefined templates.' }], relationships: ['fillable-fields', 'tables', 'checkboxes'] },
    { slug: 'classify', label: 'Classify', endpoint: '/api/classify', ownership: 'Workflow router', workflow: 'Upload -> Type detection -> Downstream route', fields: [{ name: 'documentUrl', type: 'text', required: true, note: 'Signed upload or remote file URL.' }, { name: 'taxonomy', type: 'array', required: true, note: 'Allowed document types and industry-specific labels.' }, { name: 'explain', type: 'checkbox', required: false, note: 'Include short evidence for each classification decision.' }], relationships: ['document-types', 'industries', 'workflow-routes'] },
  ],
} as const;

export type ReductoPublicContent = typeof reductoPublicContent;
