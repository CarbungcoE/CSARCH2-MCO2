type HeaderProps = {
  activePage: "simulation" | "results";
};

function Header({ activePage }: HeaderProps) {
  
  const pageTitle =
    activePage === "simulation" ? "Simulation" : "Results";

  return (
    <header className="topbar">
      <div className="breadcrumb">
        <span>Machine 6</span>
        <span className="breadcrumb-separator">/</span>
        <strong>{pageTitle}</strong>
      </div>

      <div className="topbar-right">
        <div className="machine-tag">Fully Associative</div>
        <div className="avatar">M6</div>
      </div>
    </header>
  );
}

export default Header;
