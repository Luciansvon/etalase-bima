import { useEffect, useRef, useState } from 'react';
import type { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copyStatus, setCopyStatus] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      setCopyStatus('');
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleCopyLink = async () => {
    if (!project) return;
    const shareUrl = `${window.location.origin}/katalog/#karya-${project.id}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        setCopyStatus('Tautan proyek tersalin ke clipboard.');
      } else {
        setCopyStatus(shareUrl);
      }
    } catch {
      setCopyStatus(`Salin manual: ${shareUrl}`);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby="modal-project-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      {project && (
        <div className="modal-sheet">
          <div className="modal-topbar">
            <span className="mono-label">
              {project.projectType}
              {project.version ? ` · v${project.version}` : ''}
              {project.size ? ` · ${project.size}` : ''}
            </span>
            <button
              type="button"
              className="btn-icon-close"
              aria-label="Tutup detail proyek"
              onClick={onClose}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <div className="modal-cover">
            <img
              src={project.image}
              alt={project.imageAlt}
              width={720}
              height={360}
              decoding="async"
            />
          </div>

          <div className="modal-body">
            <div className="modal-heading-row">
              <h2 id="modal-project-title">{project.name}</h2>
              <span className={`status-tag status-${project.status}`}>
                {project.status === 'available' ? 'Tersedia' : 'Unduhan ditahan'}
              </span>
            </div>

            <p className="modal-summary">{project.summary}</p>

            {project.details.map((paragraph, idx) => (
              <p key={idx} className="modal-detail-p">
                {paragraph}
              </p>
            ))}

            {project.previewNote && <p className="modal-note">{project.previewNote}</p>}

            <div className="modal-tech-list" aria-label="Teknologi dan platform">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>

            <div className="modal-actions">
              {project.status === 'available' && project.downloadUrl ? (
                <a
                  className="btn btn-primary"
                  href={project.downloadUrl}
                  aria-label={`Unduh ${project.name} versi ${project.version ?? ''} untuk ${project.platform}`}
                >
                  Unduh RBZ ({project.size})
                </a>
              ) : project.status === 'held' ? (
                <span className="hold-banner" role="note">
                  Unduhan produksi ditahan sementara menunggu audit ulang.
                </span>
              ) : null}

              {project.repoUrl && (
                <a
                  className="btn btn-secondary"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Lihat Repositori
                </a>
              )}

              <button type="button" className="btn btn-ghost" onClick={handleCopyLink}>
                Salin Tautan
              </button>
            </div>

            {copyStatus && (
              <p className="copy-status" role="status" aria-live="polite">
                {copyStatus}
              </p>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
