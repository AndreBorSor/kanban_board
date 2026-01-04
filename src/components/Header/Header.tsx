import { UserMenu } from "../UserMenu/UserMenu";

export function Header() {
  return (
    <header className="header">
      <div className="headerTitle">Awesome Kanban Board</div>
      <div className="headerRight">
        <UserMenu />
      </div>
    </header>
  );
}
