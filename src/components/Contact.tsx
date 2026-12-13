import { useForm, ValidationError } from '@formspree/react'
import { SocialLinks } from './Footer'

export default function Contact() {
  const [state, handleSubmit] = useForm('xbdwkzjo')
  return <section id="contact">
    <div className="wrap split">
      <div>
        <h2>Say hello</h2>
        <p>Question, idea or opportunity? I’d love to hear from you. For tutoring, the <a href="/tutoring/#ask">tutoring page</a> has its own form.</p>
        <SocialLinks />
      </div>
      {state.succeeded ? <p role="status">Message sent. I’ll reply by email.</p> :
        <form onSubmit={handleSubmit}>
          <input type="text" name="_gotcha" hidden tabIndex={-1} />
          <label>Name<input name="name" required autoComplete="name" /></label>
          <ValidationError field="name" errors={state.errors} />
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <ValidationError field="email" errors={state.errors} />
          <label>Message<textarea name="message" required rows={5} /></label>
          <ValidationError field="message" errors={state.errors} />
          {state.errors && Object.keys(state.errors).length > 0 &&
            <p role="alert">Something went wrong. Please try again or reach out directly on GitHub.</p>}
          <button className="action" disabled={state.submitting}>{state.submitting ? 'Sending…' : 'Send message'}</button>
          <small>Your message is sent via Formspree and is not stored on this site.</small>
        </form>}
    </div>
  </section>
}
