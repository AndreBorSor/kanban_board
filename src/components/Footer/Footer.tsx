type Props = {
  activeCount: number;
  finishedCount: number;
};

export function Footer({ activeCount, finishedCount }: Props) {
  return (
    <footer className="footer">
      <div className="footerLeft">
        <span>Active tasks: {activeCount}</span>
        <span>Finished tasks: {finishedCount}</span>
      </div>
      <div className="footerRight">Kanban board by &lt;NAME&gt;, &lt;YEAR&gt;</div>
    </footer>
  );
}
