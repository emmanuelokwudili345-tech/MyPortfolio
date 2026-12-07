import { ArrowLeft, FolderGit2 } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { PageMeta } from '../../components/PageMeta';
import './NotFound.css';

export function NotFound() {
  return (
    <div className="page-enter">
      <PageMeta
        title="404 — Page Not Found"
        description="The page you requested could not be found."
      />

      <section className="section">
        <div className="container container--narrow">
          <div className="not-found-panel">
            <span className="not-found-code">404</span>
            <span className="eyebrow">Route Not Found</span>
            <h1 className="not-found-title">This page does not exist.</h1>
            <p className="not-found-desc">
              The address may be mistyped or the page may have moved. You can return to the
              homepage or browse the project archive.
            </p>
            <div className="not-found-actions">
              <Button to="/" variant="primary">
                <ArrowLeft aria-hidden="true" />
                <span>Back to Home</span>
              </Button>
              <Button to="/projects" variant="secondary">
                <FolderGit2 aria-hidden="true" />
                <span>View Projects</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
