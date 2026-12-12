import { Suspense, use, useState } from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const documents = import.meta.glob<string>('/docs/wireframes/**/*.md', {
  query: '?raw',
  import: 'default',
});
const requests = new Map<string, Promise<string | null>>();

function loadDocument(path: string) {
  const existing = requests.get(path);
  if (existing) return existing;

  const request = documents[path]().catch(() => {
    requests.delete(path);
    return null;
  });
  requests.set(path, request);
  return request;
}

function DocumentBody({ path, request, onNavigate, onRetry }: {
  path: string;
  request: Promise<string | null>;
  onNavigate: (path: string) => void;
  onRetry: () => void;
}) {
  const markdown = use(request);

  if (markdown === null) {
    return <p role="alert">Không tải được tài liệu. <button type="button" onClick={onRetry}>Thử lại</button></p>;
  }

  return (
    <Markdown skipHtml remarkPlugins={[remarkGfm]} components={{
      a({ href, children }) {
        if (!href) return <span>{children}</span>;
        const target = new URL(href, `https://wireframe.invalid${path}`);
        if (target.origin === 'https://wireframe.invalid' && Object.hasOwn(documents, target.pathname)) {
          return <button type="button" className="spec-document__link" onClick={() => onNavigate(target.pathname)}>{children}</button>;
        }
        if (target.protocol === 'https:' && target.origin !== 'https://wireframe.invalid') {
          return <a href={target.href} target="_blank" rel="noopener noreferrer">{children}</a>;
        }
        return <span>{children}</span>;
      },
    }}>
      {markdown}
    </Markdown>
  );
}

export default function ScreenDocuments({ source }: { source: string }) {
  const original = `/${source}`;
  const [path, setPath] = useState(original);
  const [request, setRequest] = useState(() => Object.hasOwn(documents, original) ? loadDocument(original) : null);
  const initiativeIndex = Object.keys(documents).filter(candidate => (
    candidate !== original && candidate.endsWith('/README.md')
    && original.startsWith(candidate.slice(0, -'README.md'.length))
  )).sort((a, b) => b.length - a.length)[0];

  function navigate(next: string) {
    setRequest(loadDocument(next));
    setPath(next);
  }

  if (!request) return <p>Chưa có tài liệu nguồn cho luồng này.</p>;

  return (
    <div className="spec-document">
      <nav className="spec-document__nav" aria-label="Điều hướng tài liệu wireframe">
        <button type="button" disabled={path === original} onClick={() => navigate(original)}>Tài liệu của luồng</button>
        {initiativeIndex && (
          <button type="button" disabled={path === initiativeIndex} onClick={() => navigate(initiativeIndex)}>Mục lục nghiệp vụ</button>
        )}
      </nav>
      <Suspense fallback={<p role="status">Đang tải tài liệu…</p>}>
        <DocumentBody path={path} request={request} onNavigate={navigate} onRetry={() => navigate(path)} />
      </Suspense>
    </div>
  );
}
