import { useState } from 'react';
import {
  Box,
  MousePointer2,
  Brush,
  Activity,
  Settings,
  Play,
  Layers,
  ChevronRight
} from 'lucide-react';
import { Button, Tooltip, TooltipTrigger, OverlayArrow } from 'react-aria-components';
import clsx from 'clsx';
import { MOCK_BREAKDANCER_POSE } from './mocks/smpl_x_data';

type Tool = 'select' | 'point' | 'brush';

function App() {
  const [activeTool, setActiveTool] = useState<Tool>('select');
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<typeof MOCK_BREAKDANCER_POSE | null>(null);

  const handleRunInference = () => {
    setIsProcessing(true);
    // Simulate latency
    setTimeout(() => {
      setResult(MOCK_BREAKDANCER_POSE);
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      {/* Header */}
      <header className="header glass-panel" style={{ margin: '8px', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Activity className="icon-brand" size={24} style={{ color: 'var(--color-neon-magenta)' }} />
          <span className="logo">SAM-3 / BREAK_LAB</span>
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', alignSelf: 'center' }}>
            Mode: <span style={{ color: 'var(--color-neon-cyan)' }}>INTERMEDIARY_TEST</span>
          </span>
        </div>
      </header>

      {/* Main Workspace */}
      <div style={{ display: 'flex', flex: 1, padding: '0 8px 8px 8px', gap: '8px', overflow: 'hidden' }}>

        {/* Toolbar (Left) */}
        <aside className="glass-panel" style={{ width: '60px', padding: '16px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <ToolbarButton
            icon={<Box size={24} />}
            label="Box Select"
            isActive={activeTool === 'select'}
            onClick={() => setActiveTool('select')}
          />
          <ToolbarButton
            icon={<MousePointer2 size={24} />}
            label="Point Select"
            isActive={activeTool === 'point'}
            onClick={() => setActiveTool('point')}
          />
          <ToolbarButton
            icon={<Brush size={24} />}
            label="Brush Mask"
            isActive={activeTool === 'brush'}
            onClick={() => setActiveTool('brush')}
          />

          <div style={{ flex: 1 }} />

          <ToolbarButton
            icon={<Settings size={24} />}
            label="Settings"
            isActive={false}
            onClick={() => { }}
          />
        </aside>

        {/* Stage (Center) */}
        <main className="glass-panel" style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#000' }}>
          <div style={{ color: 'var(--color-text-muted)', textAlign: 'center' }}>
            <Layers size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
            <h3>Stage Empty</h3>
            <p>Load an image or drag a sample to begin segmentation.</p>
          </div>

          {/* Overlay Controls (Floating) */}
          <div style={{ position: 'absolute', bottom: '24px', left: '50%', transform: 'translateX(-50%)' }}>
            <Button
              className={clsx('btn-primary')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 24px',
                fontSize: '1rem',
                opacity: isProcessing ? 0.7 : 1
              }}
              onPress={handleRunInference}
              isDisabled={isProcessing}
            >
              {isProcessing ? 'Processing Traces...' : (
                <>
                  <Play size={20} fill="currentColor" /> Initialize Run
                </>
              )}
            </Button>
          </div>
        </main>

        {/* Parameters / Results (Right) */}
        <aside className="glass-panel" style={{ width: '320px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: '16px', borderBottom: '1px solid var(--color-border)' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--color-text-main)' }}>Parameter Inspection</h2>
          </div>

          <div style={{ flex: 1, padding: '16px', overflowY: 'auto' }}>
            {result ? (
              <div className="json-viewer">
                <ResultItem label="Label" value={result.label} highlight />
                <ResultItem label="Confidence" value={`${(result.confidence * 100).toFixed(1)}%`} />

                <div style={{ marginTop: '24px', marginBottom: '8px', fontWeight: 600, color: 'var(--color-neon-cyan)' }}>
                  SMPL-X Parameters
                </div>

                <div style={{
                  background: 'rgba(0,0,0,0.3)',
                  padding: '12px',
                  borderRadius: '8px',
                  fontFamily: 'monospace',
                  fontSize: '0.8rem',
                  color: '#94a3b8',
                  overflowX: 'auto'
                }}>
                  <span style={{ color: '#e879f9' }}>"betas"</span>: {JSON.stringify(result.smplx.betas.slice(0, 3))}... <br />
                  <span style={{ color: '#e879f9' }}>"global_orient"</span>: {JSON.stringify(result.smplx.global_orient)} <br />
                  <span style={{ color: '#e879f9' }}>"transl"</span>: {JSON.stringify(result.smplx.transl)} <br />
                  <span style={{ color: '#e879f9' }}>"body_pose"</span>: Array({result.smplx.body_pose.length * 3}) <br />
                </div>

                <Button className="btn-icon" style={{ width: '100%', marginTop: '16px', gap: '8px' }}>
                  Export JSON <ChevronRight size={16} />
                </Button>

              </div>
            ) : (
              <div style={{ opacity: 0.5, fontStyle: 'italic', fontSize: '0.9rem' }}>
                No active selection. Run inference to see SMPL-X parameters.
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}

function ToolbarButton({ icon, isActive, onClick, label }: { icon: React.ReactNode, isActive: boolean, onClick: () => void, label: string }) {
  return (
    <TooltipTrigger delay={0}>
      <Button className={clsx('btn-icon')} data-selected={isActive} onPress={onClick}>
        {icon}
      </Button>
      <Tooltip offset={8} style={{
        background: 'var(--color-bg-light)',
        border: '1px solid var(--color-border)',
        padding: '4px 8px',
        borderRadius: '4px',
        fontSize: '0.8rem',
        color: 'var(--color-text-main)'
      }}>
        {label}
        <OverlayArrow>
          <svg width={8} height={8} viewBox="0 0 8 8">
            <path d="M0 0 L4 4 L8 0" fill="var(--color-bg-light)" />
          </svg>
        </OverlayArrow>
      </Tooltip>
    </TooltipTrigger>
  );
}

function ResultItem({ label, value, highlight = false }: { label: string, value: string, highlight?: boolean }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
      <span style={{ color: 'var(--color-text-muted)' }}>{label}</span>
      <span style={{
        color: highlight ? 'var(--color-neon-green)' : 'var(--color-text-main)',
        fontWeight: highlight ? 600 : 400
      }}>{value}</span>
    </div>
  );
}

export default App
