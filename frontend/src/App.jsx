import MainLayout from "./components/layout/MainLayout";
import ChatPanel from "./pages/ChatPanel";
import CodePanel from "./pages/CodePanel";
import PreviewPanel from "./pages/PreviewPanel";
import VersionHistory from "./pages/VersionHistory";
import useVersionStore from "./store/useVersionStore";

export default function App() {
  const {
    versions,
    currentVersion,
    currentIndex,
    addVersion,
    rollbackTo
  } = useVersionStore();

  return (
    <MainLayout>
      <ChatPanel onNewVersion={addVersion} />
      <CodePanel
        code={currentVersion?.code}
        explanation={currentVersion?.explanation}
      />
      <PreviewPanel code={currentVersion?.code} />
      <VersionHistory
        versions={versions}
        currentIndex={currentIndex}
        onRollback={rollbackTo}
      />
    </MainLayout>
  );
}