export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-900" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-gray-400 sm:px-6">
        Marketplace Explorer — A catalog for{" "}
        <a
          href="https://github.com/wshobson/agents"
          className="underline transition-colors hover:text-gray-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          target="_blank"
          rel="noopener noreferrer"
        >
          claude-code-workflows
        </a>
      </div>
    </footer>
  );
}
