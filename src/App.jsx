import { useState } from 'react';
import { Button, Card, Modal } from './components/ui';

function ModalFormBody({ onSubmit, onCancel }) {
  const [projectName, setProjectName] = useState('');
  const [environment, setEnvironment] = useState('production');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = projectName.trim();
    if (!trimmed) {
      setError('Project name is required.');
      return;
    }
    onSubmit({ projectName: trimmed, environment });
  };

  return (
    <form id="modal-demo-form" className="demo-form" onSubmit={handleSubmit} noValidate>
      <div className="demo-field">
        <label htmlFor="project-name-input" className="demo-label">
          Project Name
        </label>
        <input
          id="project-name-input"
          type="text"
          className={`demo-input ${error ? 'is-error' : ''}`}
          placeholder="e.g. obsidian-design-system"
          value={projectName}
          onChange={(event) => {
            setProjectName(event.target.value);
            if (error && event.target.value.trim()) {
              setError('');
            }
          }}
        />
        {error && <p className="demo-error">{error}</p>}
      </div>

      <div className="demo-field">
        <label htmlFor="env-select" className="demo-label">
          Target Environment
        </label>
        <select
          id="env-select"
          className="demo-input"
          value={environment}
          onChange={(event) => setEnvironment(event.target.value)}
        >
          <option value="development">development</option>
          <option value="staging">staging</option>
          <option value="production">production</option>
        </select>
      </div>

      <div className="demo-form-actions">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          Create Deployment
        </Button>
      </div>
    </form>
  );
}

const SCROLL_SECTIONS = [
  {
    code: '01 // TOKENS',
    title: 'Obsidian Surface Palette',
    body: 'All components inherit CSS custom properties for canvas (#0B0D10), elevated surfaces (#14181F), crisp borders (#232933), cyan focus/primary accents (#06B6D4), and crimson danger states (#E11D48).',
  },
  {
    code: '02 // ACCESSIBILITY',
    title: 'Keyboard & ARIA Compliance',
    body: 'Buttons preserve native focus-visible rings and disabled semantics. Modals bind Escape key dismissal, restore body scroll on cleanup, and declare role="dialog" with aria-modal="true" and aria-labelledby.',
  },
  {
    code: '03 // COMPOSITION',
    title: 'Slot-Based Card Architecture',
    body: 'Card headers, badges, body content, and footers are optional slots. Omitting any slot collapses its container cleanly without leaving stray padding or borders.',
  },
  {
    code: '04 // INTERACTION',
    title: 'Backdrop & Propagation Control',
    body: 'Clicking outside the dialog triggers onClose only when closeOnBackdrop is enabled. Click events inside the dialog stop propagation so form interactions never dismiss the modal accidentally.',
  },
  {
    code: '05 // RESPONSIVE',
    title: 'Mobile-First Layout & Overflow',
    body: 'The modal container caps height at calc(100vh - 2rem) and scrolls .ui-modal-body independently while the underlying document body remains locked.',
  },
];

export default function App() {
  const [clickCount, setClickCount] = useState(0);
  const [isLoadingDemo, setIsLoadingDemo] = useState(false);
  const [activeModal, setActiveModal] = useState(null);
  const [modalNotice, setModalNotice] = useState('No modal action triggered yet.');

  const closeModal = () => setActiveModal(null);

  const handleConfirmDelete = () => {
    setModalNotice('Confirmed destructive action in Small Modal.');
    closeModal();
  };

  const handleFormSubmit = (payload) => {
    setModalNotice(
      `Created "${payload.projectName}" for ${payload.environment} in Medium Modal.`
    );
    closeModal();
  };

  return (
    <div className="showcase-shell">
      <div className="showcase-container">
        <header className="showcase-header">
          <div className="header-meta">
            <span className="mono-chip">WEEK 03 // COMPONENT LIBRARY UI</span>
            <span className="mono-chip mono-chip-cyan">3 PRIMITIVES</span>
          </div>
          <h1 className="showcase-title">
            UI<span className="title-accent">_KIT</span> Playground
          </h1>
          <p className="showcase-subtitle">
            Reusable React + Vite component primitives exported from{' '}
            <code className="inline-code">src/components/ui</code> with live
            variant, state, and accessibility controls.
          </p>
        </header>

        <section className="showcase-section" aria-labelledby="buttons-heading">
          <div className="section-head">
            <div>
              <span className="mono-chip">01 // BUTTON</span>
              <h2 id="buttons-heading" className="section-title">
                Button Variants, Sizes &amp; States
              </h2>
            </div>
            <div className="counter-pill" aria-live="polite">
              <span className="counter-label">CLICKS</span>
              <span className="counter-value">{clickCount}</span>
            </div>
          </div>

          <div className="playground-panel">
            <div className="control-group">
              <span className="group-label">VARIANTS</span>
              <div className="button-row">
                <Button
                  variant="primary"
                  onClick={() => setClickCount((prev) => prev + 1)}
                >
                  Primary
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setClickCount((prev) => prev + 1)}
                >
                  Secondary
                </Button>
                <Button
                  variant="danger"
                  onClick={() => setClickCount((prev) => prev + 1)}
                >
                  Danger
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setClickCount((prev) => prev + 1)}
                >
                  Ghost
                </Button>
              </div>
            </div>

            <div className="control-group">
              <span className="group-label">SIZES</span>
              <div className="button-row">
                <Button
                  size="sm"
                  onClick={() => setClickCount((prev) => prev + 1)}
                >
                  Small (sm)
                </Button>
                <Button
                  size="md"
                  onClick={() => setClickCount((prev) => prev + 1)}
                >
                  Medium (md)
                </Button>
                <Button
                  size="lg"
                  onClick={() => setClickCount((prev) => prev + 1)}
                >
                  Large (lg)
                </Button>
              </div>
            </div>

            <div className="control-group">
              <span className="group-label">STATES &amp; FULL WIDTH</span>
              <div className="button-row">
                <Button
                  variant="primary"
                  loading={isLoadingDemo}
                  onClick={() => setClickCount((prev) => prev + 1)}
                >
                  {isLoadingDemo ? 'Processing...' : 'Click or Toggle Loading'}
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setIsLoadingDemo((prev) => !prev)}
                >
                  {isLoadingDemo ? 'Stop Loading' : 'Simulate Loading'}
                </Button>
                <Button
                  variant="secondary"
                  disabled
                  onClick={() => setClickCount((prev) => prev + 1)}
                >
                  Disabled
                </Button>
              </div>
              <div className="full-width-row">
                <Button
                  variant="ghost"
                  fullWidth
                  onClick={() => setClickCount(0)}
                >
                  Reset Click Counter (fullWidth)
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="showcase-section" aria-labelledby="cards-heading">
          <div className="section-head">
            <div>
              <span className="mono-chip">02 // CARD</span>
              <h2 id="cards-heading" className="section-title">
                Card Surfaces &amp; Slot Composition
              </h2>
            </div>
          </div>

          <div className="cards-grid">
            <Card
              variant="default"
              interactive
              title="Default Card"
              subtitle="variant='default' + interactive"
              badge="STABLE"
              footer={
                <>
                  <Button size="sm" variant="ghost">
                    Inspect
                  </Button>
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => setClickCount((prev) => prev + 1)}
                  >
                    Action
                  </Button>
                </>
              }
            >
              Standard obsidian surface with crisp border, optional status
              badge, and footer action slot. Hover to preview interactive
              highlight.
            </Card>

            <Card
              variant="elevated"
              interactive
              title="Elevated Card"
              subtitle="variant='elevated'"
              badge="NEW"
              footer={
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setActiveModal('medium')}
                >
                  Open Form
                </Button>
              }
            >
              Raised surface layer with deeper drop shadow for featured metrics,
              release highlights, or primary dashboard panels.
            </Card>

            <Card
              variant="outlined"
              title="Outlined Card"
              subtitle="variant='outlined'"
              badge="MINIMAL"
              footer={
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => setActiveModal('small')}
                >
                  Delete Item
                </Button>
              }
            >
              Transparent container with a high-contrast border, suited for
              secondary zones or destructive confirmation previews.
            </Card>
          </div>
        </section>

        <section className="showcase-section" aria-labelledby="modals-heading">
          <div className="section-head">
            <div>
              <span className="mono-chip">03 // MODAL</span>
              <h2 id="modals-heading" className="section-title">
                Accessible Dialog Sizes &amp; Patterns
              </h2>
            </div>
            <span className="mono-notice" aria-live="polite">
              {modalNotice}
            </span>
          </div>

          <div className="playground-panel">
            <div className="button-row">
              <Button variant="danger" onClick={() => setActiveModal('small')}>
                Open Small Confirmation (sm)
              </Button>
              <Button
                variant="primary"
                onClick={() => setActiveModal('medium')}
              >
                Open Medium Form (md)
              </Button>
              <Button
                variant="secondary"
                onClick={() => setActiveModal('large')}
              >
                Open Large Scrollable (lg)
              </Button>
            </div>
          </div>
        </section>
      </div>

      <Modal
        isOpen={activeModal === 'small'}
        onClose={closeModal}
        title="Confirm Deletion"
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={closeModal}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleConfirmDelete}>
              Delete Resource
            </Button>
          </>
        }
      >
        Are you sure you want to permanently remove this deployment target?
        Press <code className="inline-code">Escape</code> or click the backdrop
        to dismiss.
      </Modal>

      <Modal
        isOpen={activeModal === 'medium'}
        onClose={closeModal}
        title="Create Deployment"
        size="md"
        closeOnBackdrop={false}
      >
        <ModalFormBody onSubmit={handleFormSubmit} onCancel={closeModal} />
      </Modal>

      <Modal
        isOpen={activeModal === 'large'}
        onClose={closeModal}
        title="Design System Specification"
        size="lg"
        footer={
          <Button variant="primary" onClick={closeModal}>
            Done Reading
          </Button>
        }
      >
        <div className="scroll-spec-list">
          {SCROLL_SECTIONS.map((item) => (
            <div key={item.code} className="scroll-spec-item">
              <span className="mono-chip">{item.code}</span>
              <h3 className="spec-item-title">{item.title}</h3>
              <p className="spec-item-copy">{item.body}</p>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
