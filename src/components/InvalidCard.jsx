/* Shown for broken links and for cards past their expiration */
export default function InvalidCard({ expired = false }) {

  if (expired) {
    return (
      <div className="page view-message invalid-url">
        <h1>
          This Love Letter Has Expired <span aria-hidden="true">💔</span>
        </h1>
        <p>
          The message is no longer available because its expiration time has passed.
        </p>
      </div>
    );
  }

  return (
    <div className="page view-message invalid-url">
      <h1>
        Invalid Love Letter Link <span aria-hidden="true">💔</span>
      </h1>
      <p>
        This link appears to be corrupted, incomplete, or no longer valid.
        Please check that you have the complete link and try again.
      </p>
    </div>
  );
}
