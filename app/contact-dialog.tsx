"use client";

import { useRef } from "react";

export default function ContactDialog() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        className="contact-trigger"
        type="button"
        aria-haspopup="dialog"
        aria-controls="kontakt"
        onClick={() => dialog.current?.showModal()}
      >
        Kontakt
      </button>
      <dialog
        className="contact-dialog"
        id="kontakt"
        aria-labelledby="contact-title"
        aria-describedby="contact-status"
        ref={dialog}
      >
        <div className="contact-heading">
          <h2 id="contact-title">Kontakt</h2>
          <button className="contact-close" type="button" onClick={() => dialog.current?.close()}>
            Lukk
          </button>
        </div>
        <p id="contact-status">Innsending er deaktivert i skissen.</p>
        {/* The dialog method keeps this preview local. Activation requires a FormSubmit recipient and POST. */}
        <form className="contact-form" action="https://formsubmit.co/" method="dialog">
          <label>
            <span>Navn</span>
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            <span>E-post</span>
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>
            <span>Melding</span>
            <textarea name="message" rows={4} required />
          </label>
          <button className="contact-send" type="submit" disabled>Send</button>
        </form>
      </dialog>
    </>
  );
}
