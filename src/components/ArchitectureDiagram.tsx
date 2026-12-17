import { useEffect, useId, useRef, useState } from 'react';
import mermaid from 'mermaid';
import { Check, Code2, Copy, GitFork, Maximize2, X } from 'lucide-react';

let mermaidInitialized = false;

function ensureMermaidInit() {
  if (mermaidInitialized) return;
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: 'base',
    htmlLabels: false,
    fontFamily: '"JetBrains Mono", "Plus Jakarta Sans", sans-serif',
    flowchart: {
      htmlLabels: false,
      curve: 'basis',
      padding: 18,
      nodeSpacing: 36,
      rankSpacing: 48,
      useMaxWidth: true,
    },
    themeVariables: {
      darkMode: true,
      background: '#0C0B0A',
      primaryColor: '#151311',
      primaryTextColor: '#F3EFEA',
      primaryBorderColor: '#F59E0B',
      secondaryColor: '#1B1815',
      secondaryTextColor: '#F3EFEA',
      secondaryBorderColor: '#2DD4BF',
      tertiaryColor: '#181512',
      tertiaryTextColor: '#F3EFEA',
      tertiaryBorderColor: '#C084FC',
      lineColor: '#9C948A',
      textColor: '#F3EFEA',
      nodeTextColor: '#F3EFEA',
      mainBkg: '#151311',
      nodeBorder: '#F59E0B',
      clusterBkg: '#11100E',
      clusterBorder: 'rgba(243, 239, 234, 0.22)',
      titleColor: '#F59E0B',
      edgeLabelBackground: '#0C0B0A',
      fontSize: '13px',
    },
    themeCSS: `
      .node text, .node tspan { fill: #F3EFEA !important; }
      .cluster-label text, .cluster-label tspan { fill: #F59E0B !important; font-weight: 600; }
      .edgeLabel text, .edgeLabel tspan { fill: #2DD4BF !important; font-size: 11px; }
      .edgeLabel rect { fill: #0C0B0A !important; opacity: 0.92; }
    `,
  });
  mermaidInitialized = true;
}

function mountSafeSvg(container: HTMLElement | null, svgMarkup: string) {
  if (!container) return;
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgMarkup, 'image/svg+xml');
  const svgEl = doc.documentElement;
  if (!svgEl || svgEl.tagName.toLowerCase() !== 'svg') return;

  svgEl.querySelectorAll('script, foreignObject').forEach((el) => el.remove());
  const allEls = svgEl.querySelectorAll('*');
  allEls.forEach((el) => {
    for (const attr of Array.from(el.attributes)) {
      if (attr.name.toLowerCase().startsWith('on')) {
        el.removeAttribute(attr.name);
      }
    }
  });

  svgEl.style.maxWidth = '100%';
  svgEl.style.height = 'auto';
  svgEl.style.display = 'block';
  svgEl.style.margin = '0 auto';

  container.replaceChildren(document.importNode(svgEl, true));
}

export default function ArchitectureDiagram({
  chart,
  title,
  compact = false,
}: {
  chart: string;
  title: string;
  compact?: boolean;
}) {
  const reactId = useId().replace(/:/g, '_');
  const inlineContainerRef = useRef<HTMLDivElement>(null);
  const modalContainerRef = useRef<HTMLDivElement>(null);

  const [svgMarkup, setSvgMarkup] = useState<string>('');
  const [renderError, setRenderError] = useState<string | null>(null);
  const [showSource, setShowSource] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!chart?.trim()) return;

    ensureMermaidInit();
    const renderId = `arch_${reactId}_${Date.now()}`;

    mermaid
      .render(renderId, chart)
      .then(({ svg }) => {
        if (cancelled) return;
        setSvgMarkup(svg);
        setRenderError(null);
      })
      .catch((err) => {
        if (cancelled) return;
        setRenderError(err instanceof Error ? err.message : 'Unable to render diagram');
      });

    return () => {
      cancelled = true;
    };
  }, [chart, reactId]);

  useEffect(() => {
    if (svgMarkup && !showSource) {
      mountSafeSvg(inlineContainerRef.current, svgMarkup);
    }
  }, [svgMarkup, showSource]);

  useEffect(() => {
    if (svgMarkup && expanded) {
      mountSafeSvg(modalContainerRef.current, svgMarkup);
    }
  }, [svgMarkup, expanded]);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  const copyCode = () => {
    navigator.clipboard.writeText(chart);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <div className="border border-theme-border bg-bg-dark/80 overflow-hidden">
        <div className="px-4 py-2.5 border-b border-theme-border bg-secondary/70 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs text-text-main">
            <GitFork size={14} className="text-accent" />
            <span>{title} — System Architecture</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSource((v) => !v)}
              className="px-2.5 py-1 border border-theme-border text-text-muted hover:text-text-main hover:border-syntax-cyan font-mono text-[11px] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Code2 size={12} className="text-syntax-cyan" />
              <span>{showSource ? 'View Diagram' : 'Mermaid Source'}</span>
            </button>
            <button
              type="button"
              onClick={copyCode}
              className="px-2.5 py-1 border border-theme-border text-text-muted hover:text-text-main hover:border-accent font-mono text-[11px] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {copied ? <Check size={12} className="text-accent" /> : <Copy size={12} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            {!showSource && svgMarkup && (
              <button
                type="button"
                onClick={() => setExpanded(true)}
                aria-label="Expand architecture diagram"
                className="px-2.5 py-1 border border-theme-border text-text-muted hover:text-accent hover:border-accent font-mono text-[11px] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Maximize2 size={12} />
                <span>Expand</span>
              </button>
            )}
          </div>
        </div>

        {showSource || renderError ? (
          <div className="p-4 sm:p-5 overflow-x-auto bg-bg-dark">
            {renderError && (
              <p className="font-mono text-xs text-syntax-amber mb-3">
                Diagram source view ({renderError})
              </p>
            )}
            <pre className="font-mono text-xs text-text-muted leading-relaxed whitespace-pre">
              {chart}
            </pre>
          </div>
        ) : (
          <div
            ref={inlineContainerRef}
            className={`p-4 sm:p-6 overflow-auto bg-bg-dark ${
              compact ? 'max-h-[540px]' : 'min-h-[260px]'
            }`}
          />
        )}
      </div>

      {expanded && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setExpanded(false)}
        >
          <div
            className="max-w-6xl w-full max-h-[90vh] border border-theme-border bg-bg-dark flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3 border-b border-theme-border bg-secondary flex items-center justify-between">
              <span className="font-mono text-xs text-text-main">
                {title} — System Architecture Diagram
              </span>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Close expanded architecture diagram"
                className="text-text-muted hover:text-accent p-1 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div
              ref={modalContainerRef}
              className="p-6 overflow-auto flex-1 bg-bg-dark"
            />
          </div>
        </div>
      )}
    </>
  );
}
