function Header({ cartItemCount, onCartClick }) {
  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px",
        background: "linear-gradient(90deg,#7b2ff7,#f107a3)",
        color: "white"
      }}
    >
      <h1>QuickCart</h1>

      <button
        onClick={onCartClick}
        style={{
          background: "white",
          border: "none",
          padding: "10px 15px",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Cart ({cartItemCount})
      </button>
    </header>
  );
}

export default Header;