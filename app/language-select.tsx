"use client";

import { useState } from "react";

export default function LanguageSelect() {
  const [showNotice, setShowNotice] = useState(false);

  return (
    <div className="language-select">
      <fieldset className="language-options">
        <legend>Språk</legend>
        <div className="language-buttons">
          <button type="button" aria-current="true" onClick={() => setShowNotice(false)}>Norsk</button>
          <span aria-hidden="true">/</span>
          <button type="button" lang="en" onClick={() => setShowNotice(true)}>English</button>
        </div>
      </fieldset>
      <output id="language-status" className="language-status">
        {showNotice ? "Engelsk kommer senere. Siden vises på norsk." : null}
      </output>
    </div>
  );
}
