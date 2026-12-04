import { Breadcrumb, Button, Field, Switch, Toast, useToast } from '@kavo-ui/react';
import { useEffect, useState } from 'react';
import type { ReactElement } from 'react';
import { initialMembers, type Member } from './data';
import { MembersScreen } from './screens/MembersScreen';
import { SettingsScreen } from './screens/SettingsScreen';

type View = 'members' | 'settings';
type Theme = 'light' | 'dark';

export function App(): ReactElement {
  return (
    <Toast.Provider>
      <Console />
      <Toast.Viewport />
    </Toast.Provider>
  );
}

function Console(): ReactElement {
  const { toast } = useToast();
  const [view, setView] = useState<View>('members');
  const [theme, setTheme] = useState<Theme>('light');
  const [members, setMembers] = useState<Member[]>(initialMembers);

  useEffect(() => {
    document.documentElement.dataset.kavoTheme = theme;
  }, [theme]);

  function handleDelete(member: Member): void {
    setMembers((current) => current.filter((entry) => entry.id !== member.id));
    toast({ title: 'Member removed', description: `${member.name} no longer has access.` });
  }

  const current = view === 'members' ? 'Members' : 'Settings';

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-identity">
          <Breadcrumb.Root>
            <Breadcrumb.List>
              <Breadcrumb.Item>
                <Breadcrumb.Page>Kavo Console</Breadcrumb.Page>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Separator />
                <Breadcrumb.Page>{current}</Breadcrumb.Page>
              </Breadcrumb.Item>
            </Breadcrumb.List>
          </Breadcrumb.Root>
          <h1>Kavo Console</h1>
          <p>Manage members and your account settings.</p>
        </div>

        <div className="app-actions">
          <nav className="view-nav" aria-label="Console sections">
            <Button
              variant={view === 'members' ? 'secondary' : 'ghost'}
              aria-current={view === 'members' ? 'page' : undefined}
              onClick={() => setView('members')}
            >
              Members
            </Button>
            <Button
              variant={view === 'settings' ? 'secondary' : 'ghost'}
              aria-current={view === 'settings' ? 'page' : undefined}
              onClick={() => setView('settings')}
            >
              Settings
            </Button>
          </nav>
          <Field.Root name="theme" className="theme-toggle">
            <Field.Label>Dark theme</Field.Label>
            <Switch.Root
              checked={theme === 'dark'}
              onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
            >
              <Switch.Thumb />
            </Switch.Root>
          </Field.Root>
        </div>
      </header>

      <main className="app-main">
        {view === 'members' ? (
          <MembersScreen members={members} onDelete={handleDelete} />
        ) : (
          <SettingsScreen />
        )}
      </main>
    </div>
  );
}
