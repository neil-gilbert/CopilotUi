import type { RepoGroupDto } from '@shared/types';

interface SidebarProps {
  tree: RepoGroupDto[];
  activeThreadId: string | null;
  activeRepoId: string | null;
  view: 'chat' | 'skills' | 'automations';
  onNewThread: () => void;
  onOpenSkills: () => void;
  onOpenAutomations: () => void;
  onSelectThread: (threadId: string, repoId: string) => void;
  onCreateThreadInRepo: (repoId: string) => void;
}

export function Sidebar(props: SidebarProps) {
  const activeGroup = props.tree.find((group) => group.repo.id === props.activeRepoId) ?? props.tree[0] ?? null;
  const activeRepoId = activeGroup?.repo.id ?? null;

  return (
    <aside className="sidebar" data-testid="sidebar">
      <div className="sidebar-top-actions">
        <button className="menu-action" data-testid="menu-new-thread" onClick={props.onNewThread}>
          <span className="menu-action-icon">✎</span>
          <span>New thread</span>
        </button>
        <button
          className="menu-action"
          data-testid="menu-automations"
          onClick={props.onOpenAutomations}
        >
          <span className="menu-action-icon">◔</span>
          <span>Automations</span>
        </button>
        <button className="menu-action" data-testid="menu-skills" onClick={props.onOpenSkills}>
          <span className="menu-action-icon">◇</span>
          <span>Skills</span>
        </button>
      </div>

      <div className="thread-section-head">
        <div className="thread-section-title">Threads</div>
        {activeGroup && (
          <button
            className="repo-add-thread"
            data-testid={`repo-add-thread-${activeGroup.repo.id}`}
            onClick={() => props.onCreateThreadInRepo(activeGroup.repo.id)}
            title="New thread"
          >
            +
          </button>
        )}
      </div>

      <div className="active-thread-list">
        <div className="thread-list">
          {(activeGroup?.threads ?? []).map((thread) => (
            <button
              key={thread.id}
              className={`thread-item ${props.activeThreadId === thread.id ? 'active' : ''}`}
              data-testid={`thread-item-${thread.id}`}
              onClick={() => {
                if (activeRepoId) {
                  props.onSelectThread(thread.id, activeRepoId);
                }
              }}
              title={thread.title}
            >
              <span className="thread-title">{thread.title}</span>
              <span className="thread-time">{formatRelative(thread.updatedAt)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-settings">
        <span className="menu-action-icon">⚙</span>
        <span>Settings</span>
      </div>
    </aside>
  );
}

function formatRelative(value: string): string {
  const date = new Date(value);
  const diffMs = Date.now() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHours < 24) {
    return `${Math.max(diffHours, 0)}h`;
  }

  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d`;
}
