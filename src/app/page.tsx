const steps = [
  ["01", "Describe the idea", "Tell your coding agent what you want to make and who it helps."],
  ["02", "Shape a small first version", "Choose the core experience, review the tradeoffs, and agree on scope."],
  ["03", "Build one sprint at a time", "Keep working features, clear commits, and useful project notes."],
];
export default function Home() {
  return (
    <main>
      <p className="eyebrow">YOUR PERSONAL PROJECT STARTER</p>
      <h1>One idea.<br /><span>A clear path to built.</span></h1>
      <p className="intro">Your workspace is ready. Open your coding agent and describe what you want to create.</p>
      <ol>{steps.map(([number, title, detail]) => (
        <li key={number}><span className="number">{number}</span><div><h2>{title}</h2><p>{detail}</p></div></li>
      ))}</ol>
      <footer>Next.js frontend · Supabase · Made to become your project</footer>
    </main>
  );
}
