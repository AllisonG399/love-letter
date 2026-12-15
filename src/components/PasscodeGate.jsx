import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

/* Locked screen shown until the recipient enters the right passcode */
export default function PasscodeGate({
  passcode,
  onUnlock,
  buttonClassName = "",
}) {
  const [enteredPasscode, setEnteredPasscode] = useState("");
  const [showPasscode, setShowPasscode] = useState(false);
  const [passcodeError, setPasscodeError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (enteredPasscode === passcode) {
      setPasscodeError("");
      onUnlock();
      return;
    }

    setPasscodeError("Incorrect passcode. Please try again.");
  };

  return (
    <div className="page view-message">

      <section className="hero view-hero passcode-hero">

        <h1 className="hero-title">
          This Card Is Locked <span aria-hidden="true">🔒</span>
        </h1>

        <p className="hero-subtitle">
          Enter the passcode to reveal your Love Letter
        </p>
      </section>

      <form
        className="passcode-container"
        onSubmit={handleSubmit}
      >

        <div className="passcode-input-wrapper">

          <label htmlFor="card-passcode" className="sr-only">
            Passcode
          </label>

          <input
            id="card-passcode"
            type={showPasscode ? "text" : "password"}
            placeholder="Enter passcode"
            value={enteredPasscode}
            onChange={(e) => {
              setEnteredPasscode(e.target.value);
              setPasscodeError("");
            }}
            aria-invalid={!!passcodeError}
            aria-describedby={passcodeError ? "passcode-error" : undefined}
            autoComplete="off"
          />

          {/* Toggle passcode visibility */}
          <button
            type="button"
            className="passcode-toggle"
            onClick={() => setShowPasscode((previous) => !previous)}
            aria-label={showPasscode ? "Hide passcode" : "Show passcode"}
          >
            <FontAwesomeIcon
              icon={showPasscode ? faEyeSlash : faEye}
              aria-hidden="true"
            />
          </button>
        </div>

        {passcodeError && (
          <p
            id="passcode-error"
            className="form-error"
            role="alert"
          >
            {passcodeError}
          </p>
        )}

        <button
          type="submit"
          className={`generate-button ${buttonClassName}`.trim()}
        >
          Unlock
        </button>
      </form>
    </div>
  );
}
