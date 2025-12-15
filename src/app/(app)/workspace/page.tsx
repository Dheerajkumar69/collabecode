import { redirect } from 'next/navigation';

export default function WorkspaceRedirect() {
    // Redirect to a default workspace
    redirect('/workspace/demo');
}
