import { HiOutlineCheckCircle, HiOutlineTruck, HiOutlineCube, HiOutlineLocationMarker } from 'react-icons/hi';

const statusIcons = {
  'Order Placed': HiOutlineCube,
  'Processing': HiOutlineCube,
  'Picked & Packed': HiOutlineCube,
  'Gate Scan — Exit': HiOutlineLocationMarker,
  'Gate Scan — Entry': HiOutlineLocationMarker,
  'In Transit': HiOutlineTruck,
  'In Transit — Hub': HiOutlineTruck,
  'In Transit — Dispatch': HiOutlineTruck,
  'In Transit — Port': HiOutlineTruck,
  'Customs Cleared': HiOutlineCheckCircle,
  'Out for Delivery': HiOutlineTruck,
  'Delivered': HiOutlineCheckCircle,
};

export default function TrackingTimeline({ events }) {
  return (
    <div className="tracking-timeline">
      {events.map((event, index) => {
        const Icon = statusIcons[event.status] || HiOutlineCube;
        const isLast = index === events.length - 1;
        const isDelivered = event.status === 'Delivered';

        return (
          <div key={event.id} className={`timeline-item ${isLast ? 'current' : ''} ${isDelivered ? 'delivered' : ''}`}>
            <div className="timeline-line-container">
              <div className={`timeline-dot ${isLast ? 'pulse' : ''}`}>
                <Icon />
              </div>
              {index < events.length - 1 && <div className="timeline-line" />}
            </div>
            <div className="timeline-content">
              <div className="timeline-header">
                <span className="timeline-status">{event.status}</span>
                <span className="timeline-time">{event.timestamp}</span>
              </div>
              <p className="timeline-detail">{event.detail}</p>
              <div className="timeline-meta">
                <span className="meta-item">📍 {event.location}</span>
                {event.warehouse !== '—' && <span className="meta-item">🏭 {event.warehouse}</span>}
                {event.gate !== '—' && <span className="meta-item">🚧 {event.gate}</span>}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
