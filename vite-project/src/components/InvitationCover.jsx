export function InvitationCover({ isOpen, data, onOpen }) {
  return (
    <div
      className={`cover-overlay ${isOpen ? 'is-hidden' : ''}`}
      aria-hidden={isOpen}
    >
      <div className="cover-card">
        <span className="eyebrow">Wedding Invitation</span>
        <div className="cover-monogram">{data.monogram}</div>
        <h1 className="cover-names">{data.coupleNames}</h1>
        <p className="cover-date">{data.shortDate}</p>

        <div className="cover-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onOpen}
          >
            Open Invitation
          </button>
        </div>
      </div>
    </div>
  );
}
