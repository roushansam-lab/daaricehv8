'use client';
import {PageIntro,Eyebrow} from '../components/blocks';

const WHATSAPP_NUMBER = '917905381377';

export default function Contact(){
  function sendEnquiry(event){
    event.preventDefault();
    const form = event.currentTarget;
    if(!form.reportValidity()) return;
    const data = new FormData(form);
    const lines = [
      'PROJECT ENQUIRY — DDARICHE DESIGN STUDIO',
      '',
      ...[...data.entries()].map(([key,value]) => `${key.replace(/_/g,' ').replace(/\b\w/g, c => c.toUpperCase())}: ${String(value).trim()}`),
      '',
      'Sent from the website contact form.'
    ];
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    // Open WhatsApp directly from the submit interaction. The visitor reviews and sends the prefilled message in WhatsApp.
    window.location.assign(url);
  }

  return <>
    <PageIntro tag="PROJECT ENQUIRIES" title="Tell us what you’re<br/>working on." desc="Share a little about your project, the drawing scope and where you need support. We’ll use this information to understand the right next step."/>
    <section className="contact-layout">
      <div className="contact-aside">
        <Eyebrow>START A CONVERSATION</Eyebrow>
        <h2>Clear scope.<br/><i>Good collaboration.</i></h2>
        <p>For project enquiries, sample drawing requests or ongoing drafting support, send us a note directly on WhatsApp.</p>
        <a className="contact-whatsapp-link" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello, I would like to discuss a tile and stone shop drawing project.')}`} target="_blank" rel="noopener noreferrer">WhatsApp +91 79053 81377 ↗</a>
        <small>Our team will receive your enquiry in WhatsApp. No enquiry is stored on this static website.</small><div className="office-address-card"><span className="office-kicker">OUR OFFICE</span><address>Innov8 Ackruti Star,<br/>3rd Floor, 301, Ackruti Star,<br/>Central Road, Marol MIDC,<br/>Near Marol Telephone Exchange,<br/>Andheri (E), Mumbai, 400093</address><a href="https://www.google.com/maps/search/?api=1&query=Innov8%20Ackruti%20Star%2C%203rd%20Floor%2C%20301%2C%20Ackruti%20Star%2C%20Central%20Road%2C%20Marol%20MIDC%2C%20Near%20Marol%20Telephone%20Exchange%2C%20Andheri%20(E)%2C%20Mumbai%2C%20400093" target="_blank" rel="noopener noreferrer">Get directions ↗</a></div>
      </div>
      <form className="contact-form" onSubmit={sendEnquiry}>
        <div className="form-grid">
          <label>Your name<input required name="name" autoComplete="name" placeholder="Name"/></label>
          <label>Company<input name="company" autoComplete="organization" placeholder="Company / studio"/></label>
          <label>Work email<input required type="email" name="email" autoComplete="email" placeholder="name@company.com"/></label>
          <label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" placeholder="Country code + number"/></label>
          <label className="wide">Country<input name="country" autoComplete="country-name" placeholder="Country"/></label>
          <label className="wide">Service required<select name="service"><option>Tile shop drawings</option><option>Stone shop drawings</option><option>Technical details</option><option>Material documentation</option><option>Drawing coordination & revisions</option><option>Multiple services</option></select></label>
          <label className="wide">Tell us about your project<textarea required name="project_details" rows="5" placeholder="Project type, areas, materials, drawing requirements and expected timeline..."/></label>
        </div>
        <button className="button button-dark whatsapp-submit" type="submit"><span>Send enquiry via WhatsApp</span><b>↗</b></button>
        <p className="form-note">Submitting opens WhatsApp with your enquiry details pre-filled. Please review the message and tap Send in WhatsApp to share it with us. This website does not store your information or upload files.</p>
      </form>
    </section>
  </>;
}
