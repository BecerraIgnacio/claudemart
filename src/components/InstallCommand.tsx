import CopyButton from "./CopyButton";

export default function InstallCommand({ command }: { command: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg bg-gray-900 px-4 py-3">
      <code className="min-w-0 flex-1 truncate text-sm text-gray-100">
        {command}
      </code>
      <CopyButton text={command} />
    </div>
  );
}
