import {tickets} from '../ticket-config';
const terms=[
['Non-Refundable','All ticket purchases are final. Tickets are non-refundable under any circumstances, including but not limited to, personal reasons, weather conditions, or other unforeseen events.'],
['Non-Transferable',"Tickets are non-transferable. The name on the ticket must match the attendee's ID at the entrance. Any attempt to transfer or sell tickets to another person will render the ticket invalid."],
['Event Date and Time','The event is scheduled for December 6th. The organizer reserves the right to make changes to the event schedule, including the date and time, if necessary. Attendees will be notified of any changes via the contact information provided during ticket purchase.'],
['Entry Requirements','Attendees must present a valid ticket and a matching government-issued photo ID for entry. Failure to present these documents will result in denial of entry.'],
['Age Restrictions','The event is open to all ages. However, children under the age of 12 must be accompanied by an adult.'],
['Health and Safety','Attendees agree to comply with all health and safety guidelines and protocols in place at the time of the event. The organizer reserves the right to refuse entry to anyone who does not comply with these guidelines.'],
['Liability','The organizer is not responsible for any personal injury, loss, or damage to personal property that occurs during the event. Attendees participate at their own risk.'],
['Prohibited Items','The following items are prohibited at the event: weapons, illegal substances, outside food and beverages, and any items deemed dangerous by the event security.'],
['Code of Conduct','Attendees are expected to conduct themselves in a respectful and orderly manner. The organizer reserves the right to remove any individual from the event who is deemed disruptive or in violation of these terms and conditions.'],
['Recording and Photography','By attending the event, attendees consent to being photographed and recorded for promotional purposes. These images and recordings may be used by the organizer without compensation.'],
['Changes and Cancellations','The organizer reserves the right to make changes to the event lineup, schedule, and activities without prior notice. In the unlikely event of a cancellation, the organizer will not be liable for any expenses incurred by attendees.'],
['Acceptance of Terms','By purchasing a ticket, attendees agree to abide by these terms and conditions. Failure to comply with these terms may result in denial of entry or removal from the event without refund.']
];
export default function Terms(){return <main className="terms-page"><a href="/#registrations">← Back to festival</a><p><small>WINTER FEST {tickets.year} / GENERAL PASSES</small></p><h1>Ticket Purchase<br/>Terms &amp; Conditions</h1><ol>{terms.map(([name,body])=><li key={name}><strong>{name}</strong><p>{body}</p></li>)}</ol><a className="cta" href={tickets.bookingUrl} target="_blank" rel="noopener noreferrer">Get tickets ↗</a></main>}
